import { DistanceCharacter } from './DistanceCharacter.js';

export class Daemon extends DistanceCharacter {
  constructor(distance) {
    super(100, distance);
  }
}