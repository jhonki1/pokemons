import { Injectable } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { PaginationDto } from '../shared/dtos/pagination.dto';
import { PokeAPIResponse } from './interfaces/pokeapi.response';
import { Pokemon } from './entities/pokemon.entity';

@Injectable()
export class PokemonsService {

  paginatedPokemonsCache = new Map<string, Pokemon[]>();

  create(createPokemonDto: CreatePokemonDto) {
    return 'This action adds a new pokemon';
  }

  async findAll(paginationDto: PaginationDto): Promise<Pokemon[]> {
    const { page = 2, limit = 10 } = paginationDto;

    const cacheKey = `page:${page}-limit:${limit}`;
    if (this.paginatedPokemonsCache.has(cacheKey)) {
      return this.paginatedPokemonsCache.get(cacheKey) as Pokemon[];
    }

    const url = `https://pokeapi.co/api/v2/pokemon?offset=${(page - 1) * limit}&limit=${limit}`;
    const response = await fetch(url);
    const data = (await response.json()) as PokeAPIResponse;
    const pokemonPromises = data.results.map((pokemon) => {
      const id = parseInt(pokemon.url.split('/').filter(Boolean).pop() || '0', 10);
      return this.getPokemonInformation(id);
    });

    this.paginatedPokemonsCache.set(cacheKey, await Promise.all(pokemonPromises));
    return Promise.all(pokemonPromises);
  }

  findOne(id: number) {
    return `This action returns a #${id} pokemon`;
  }

  update(id: number, updatePokemonDto: UpdatePokemonDto) {
    return `This action updates a #${id} pokemon`;
  }

  remove(id: number) {
    return `This action removes a #${id} pokemon`;
  }

  private async getPokemonInformation(id: number): Promise<Pokemon> {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();

    return {
      id: data.id,
      name: data.name,
      type: data.types.map((t) => t.type.name).join(', '),
      hp: data.stats.find((s) => s.stat.name === 'hp')?.base_stat || 0,
      sprites: Object.values(data.sprites)
        .filter((sprite) => typeof sprite === 'string' && sprite)
        .map((sprite) => sprite as string),
    };
  }
}
