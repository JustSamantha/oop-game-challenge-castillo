function Player(name) {
  this.name = name;
  this.lvl = 1;
  this.points = 0;
}

Player.prototype.gainXP = function (xp) {
  this.points += xp;
  if (this.points >= 10) {
    this.points -= 10;
    this.lvl++;
  }
};

Player.prototype.describe = function () {
  console.log(`Name: ${this.name} - Level: ${this.lvl} - XP: ${this.points}`);
};

const player1 = new Player('Penny');
player1.describe();
player1.gainXP(9);
player1.describe();
player1.gainXP(8);
player1.describe();
