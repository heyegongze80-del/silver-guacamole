// /*function calculateTotal(price:number,quantity:number):number{
//     return price*quantity;
// }

// const result:number=calculateTotal(100,5);

// function printNames(names:string[]):void{
//     names.forEach(name=>console.log(name));
// }
// printNames(["田中","佐藤","鈴木"]);

// const mixed:(string|number)[]=["hello",42,"world",100];
// interface User{
//     name:string;
//     age:number;
// }
// const users:User[]=[
//     {name:"太郎",age:25},
//     {name:"花子",age:28}
// ];

// let adultAge:18;//リテラル型（１８）
// adultAge=20;*/

// type Role=number|string;
// type EventType='click'|'hover'|'keydown';

// let firstRole:Role;
// let lastRole:Role;

// type Cat = 'mike' | 'dora' | 'persian';
// type Dog = 'shiba' | 'poodle';
// type Animal = Cat | Dog;//Animal は上記の５つをすべて含む

// let pet: Animal = 'shiba';

// type Person={
//     name:string;
//     age:number
// };

// const tom: Person = {
//     name: 'Tom',
//     age: 20,
// };

// const bob: Person = {
//     name: 'Bob',
//     age: 30,
//     gender: 'female', 
// };
// const bob={
//     name:'Bob',
//     age:30,
//     gender:'female',
// };
// const bobAsPerson:Person=bob;


// let value1:any=1;
// value1='noTypCheck';
// value1.noTypCheck();
// let value2=[1,2,3];
// let value3=value1+value2;

// let value1:unknown=1;
// let value2:number=value1;

// let myfunction:(arg1:number,arg2:number)=>boolean;
// myfunction=(arg1,arg2)=>{
//     return arg1>arg2;
// }
// const result=myfunction(5,10);
// console.log(result);

// type Calc=(a: number, b: number) => number;
// const add:Calc=(a,b)=>a-b;
// console.log(add(5,10));

// interface Point{
//     readonly x:number;
//     readonly y:number;
// }
// const point:Point={
// x:10,
// y:20,
// };

// interface FruitStock {
//     [i: string]: number;//iは何個入るか決まってない
// }

// const fruit: FruitStock = {};
// fruit.apple = 3;
// fruit.orange = 5;
// fruit.banana = 9; 

// class Person{
//     readonly name: string;
//     age: number;
//     hobbies?: string[];

//     constructor(name: string,age: number){
//         this.name=name;
//         this.age=age;
//     }
//     greet(greeting:string):void{
//         console.log('Hello ${greeting}.');
//     }
// }
// let tom:Person;
// tom=new Person('Tom',30);

// tom.hobbies=['aaa'];

// class Circle{
//     private _radius:number;
//     constructor(radius:number){
//         this._radius=radius;
//     }
//     get radius():number{
//         console.log('半径を取得');
//         return this._radius
//     }
//     set radius(value:number){
//         if(value<=0){
//             throw new Error('不正な値です');
//         }
//         console.log('半径を設定');
//         this._radius=value;
//     }
// }

class Circle{
    static PI:number=3.14;
    radius:number;
    constructor(radius:number){
        this.radius=radius;
    }
    getArea():number{
        return Circle.PI*this.radius*this.radius;
    }
}
console.log(Circle.PI);
const circleA=new Circle(5);
console.log(circleA.getArea());
const circleB = new Circle(10);
console.log(circleB.getArea());