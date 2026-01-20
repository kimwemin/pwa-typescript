//-----------------------
interface User {
    readonly name: string;
    age?: number;
}

const user: User = {
    name: '홍길동',
}

// user.name = 'test'; // error


//-----------------------
// 인터페이스 확장
// `extends` 키워드를 사용해서 기존 인터페이스를 상속해서 확장해나가는 기법
interface Animal {
    name: string;
}
interface Human extends Animal {
    age: number;
}
// 다중 확장
// 현재 Human은 Animal을 상속 받고 있기에 아래에서 Animal을 빼도 똑같이 작동한다
interface Douner extends Animal, Human {
    kinds: string;
}


//-----------------------
// 선언 병합
interface Dog { name: string; }
interface Dog { age: number; }
// const dog: Dog = {
//     name: '흰둥이',
//     age: 2, // 같은 이름일 경우 선언이 합쳐져 name과 age를 같이 갖게 된다
// }


//-----------------------
// 메소드 정의
interface Dog {
    // 함수 타입 프로퍼티 방식
    barking: (arg: Animal) => void;
    
    // 메소드 시그니처 방식
    // 함수 타입 프로퍼티보다 타입을 느슨하게 체크한다
    barking2(arg: Animal): void;
}
let humanBarking = (arg: Human) => console.log(arg.name);
// const dog2: Dog = {
//     // barking: humanBarking,
//     barking2: humanBarking,
// }


//-----------------------
// 메소드 오버로딩
interface Cat {
    // 함수 타입 프로퍼티로는 메소드 오버로딩이 불가능
    // mya: () => void;
    // mya: (arg: string) => void;

    // 메소드 시그니처 방식으로 메소드 오버로딩 가능
    // 체크가 느슨해지기에 주의해서 사용해야 함
    mya(): void;
    mya(arg: string): void;
}