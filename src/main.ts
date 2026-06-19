//オブジェクト型
class Character{
    name:string;
    hp:number;
    attackPower:number;

    constructor(name:string,hp:number,attackPower:number){
        this.name=name;
        this.hp=hp;
        this.attackPower=attackPower;
    }


    //キャラクターを作成
    attack(target:Character):void{
       target.hp-=this.attackPower;
       console.log(`${this.name}の攻撃！${target.name}に${this.attackPower}のダメージ！`);
       console.log(`${target.name}の残りHP:${target.hp}`);
    }
}
        //それぞれのステイタス
        const hero=new Character('zamma',100,25);
        const slime=new Character('スライム',40,10);
        
        //heroがslimeに攻撃
        hero.attack(slime);

        //継承　Characterのもつ情報をwarriorも持ってる
        class Warrior extends Character{
            //オーバーライド
            attack(target: Character): void {
                //ダメージを二倍
                const criticalDamege=this.attackPower*2

                target.hp-=criticalDamege;

                console.log(`${this.name}の攻撃！${target.name}に${criticalDamege}の大ダメージ！`);
                console.log(`${target.name}の残りHP:${target.hp}`);
            }
            
        }

    const warrior=new Warrior(`シャー`,120,30);
    warrior.attack(slime);