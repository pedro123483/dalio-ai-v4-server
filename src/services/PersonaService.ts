import { PersonaRepository } from '../repositories/PersonaRepository.js';
import { UserProfileRepository } from '../repositories/UserProfileRepository.js';
import type { Persona, UserProfile } from '../models/index.js';

export const DEFAULT_PERSONA_SLUG = 'dalio_default';

interface AssignOptions {
  assignedBy?: string;
  reason?: string;
}

interface EnsurePersonaResult {
  persona: Persona | null;
  profile: UserProfile | null;
}

export class PersonaService {
  private personaRepo: PersonaRepository;
  private userProfileRepo: UserProfileRepository;
  private personaCache: Map<number, Persona> = new Map();
  private slugCache: Map<string, Persona> = new Map();
  private defaultPersonaLoaded = false;

  constructor() {
    this.personaRepo = new PersonaRepository();
    this.userProfileRepo = new UserProfileRepository();
  }

  private cachePersona(persona: Persona): void {
    if (!persona) {
      return;
    }
    this.personaCache.set(persona.id, persona);
    this.slugCache.set(persona.slug, persona);
  }

  async getPersonaById(id: number): Promise<Persona | null> {
    if (this.personaCache.has(id)) {
      return this.personaCache.get(id) ?? null;
    }

    const persona = await this.personaRepo.findById(id);
    if (persona) {
      this.cachePersona(persona);
    }
    return persona;
  }

  async getPersonaBySlug(slug: string): Promise<Persona | null> {
    if (this.slugCache.has(slug)) {
      return this.slugCache.get(slug) ?? null;
    }

    const persona = await this.personaRepo.findBySlug(slug);
    if (persona) {
      this.cachePersona(persona);
    }
    return persona;
  }

  async getDefaultPersona(): Promise<Persona | null> {
    if (this.defaultPersonaLoaded && this.slugCache.has(DEFAULT_PERSONA_SLUG)) {
      return this.slugCache.get(DEFAULT_PERSONA_SLUG) ?? null;
    }

    const persona = await this.getPersonaBySlug(DEFAULT_PERSONA_SLUG);
    this.defaultPersonaLoaded = true;
    return persona;
  }

  private async logAssignment(profile: UserProfile, personaId: number | null, options?: AssignOptions) {
    try {
      await this.personaRepo.logUserAssignment(
        profile.user_id,
        personaId,
        options?.assignedBy ?? 'system',
        options?.reason ?? 'auto-assignment'
      );
    } catch (error) {
      console.error('Erro ao registrar histórico de persona:', error);
    }
  }

  async assignPersonaById(
    whatsappNumber: string,
    personaId: number,
    options?: AssignOptions
  ): Promise<EnsurePersonaResult> {
    const profile = await this.userProfileRepo.findByWhatsappNumber(whatsappNumber);
    if (!profile) {
      return { persona: await this.getPersonaById(personaId), profile: null };
    }

    const persona = await this.getPersonaById(personaId);
    if (!persona) {
      return { persona: null, profile };
    }

    const updatedProfile = await this.userProfileRepo.updateProfile(whatsappNumber, {
      persona_id: persona.id,
      persona_assigned_at: new Date()
    });

    await this.logAssignment(updatedProfile, persona.id, options);
    return { persona, profile: updatedProfile };
  }

  async assignPersonaBySlug(
    whatsappNumber: string,
    slug: string,
    options?: AssignOptions
  ): Promise<EnsurePersonaResult> {
    const persona = await this.getPersonaBySlug(slug);
    if (!persona) {
      return { persona: null, profile: await this.userProfileRepo.findByWhatsappNumber(whatsappNumber) };
    }
    return this.assignPersonaById(whatsappNumber, persona.id, options);
  }

  async ensurePersonaForUser(
    whatsappNumber: string,
    options?: AssignOptions & { defaultSlug?: string }
  ): Promise<EnsurePersonaResult> {
    const profile = await this.userProfileRepo.findByWhatsappNumber(whatsappNumber);
    if (!profile) {
      return { persona: await this.getDefaultPersona(), profile: null };
    }

    if (profile.persona_id) {
      const persona = await this.getPersonaById(profile.persona_id);
      if (persona) {
        return { persona, profile };
      }
    }

    const slug = options?.defaultSlug ?? DEFAULT_PERSONA_SLUG;
    const persona = await this.getPersonaBySlug(slug) ?? await this.getDefaultPersona();

    if (!persona) {
      return { persona: null, profile };
    }

    const updatedProfile = await this.userProfileRepo.updateProfile(whatsappNumber, {
      persona_id: persona.id,
      persona_assigned_at: new Date()
    });

    await this.logAssignment(updatedProfile, persona.id, options);

    return { persona, profile: updatedProfile };
  }

  clearCache(): void {
    this.personaCache.clear();
    this.slugCache.clear();
    this.defaultPersonaLoaded = false;
  }
}

const personaService = new PersonaService();
export default personaService;

