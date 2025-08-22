export class DistanceCharacter {
  #attack;
  #stoned;
  #distance;

  constructor(attack, distance) {
    this.attack = attack;
    this.distance = distance;
    this.stoned = false;
  }

  set attack(value) {
    this.#attack = value;
  }

  set distance(value) {
    this.#distance = value;
  }

  set stoned(value) {
    this.#stoned = value;
  }

  get attack() {
    let attackValue = this.#attack * this.pct();
    if (this.#stoned) {
      attackValue = attackValue - Math.log2(this.#distance) * 5;
    }
    return attackValue > 0 ? attackValue : 0;
  }

  get distance() {
    return this.#distance;
  }

  get stoned() {
    return this.#stoned;
  }

  pct() {
    let pct = 1 - (this.#distance - 1) / 10;
    return pct.toFixed(1);
  }
}
