// -----------------------------
// Class : 객체를 정의하기 위한 집합, 타입으로도 사용 가능
// 클래스명은 파스칼케이스로 작성
// 파일명은 클래스명과 동일하게 작성
// 기본적으로 한 시스템 내에서 클래스명은 중복 X

class Animal {
    // ---------------
    // Field 정의
    // ---------------
    // 인스턴스 필드
    public name: string = '동물';

    // 정적(static) 필드
    // 클래스에 귀속된 것, 서버가 켜지고 꺼질 때 같이 켜지고 꺼진다.
    public static sName: string = '스테틱 이름';
    
    // ---------------
    // 메소드 정의
    // ---------------
    // 인스턴스 메소드
    public getName(): string {
        return '인스턴스 메소드';
    }
    
    // 정적 메소드
    public static getSName(): string {
        return '정적 메소드';
    }
}

// 인스턴스 필드 접근
// 정적 필드 접근 불가
const animal: Animal = new Animal();
animal.name;
animal.getName();

// 정적 필드 접근
Animal.sName;
Animal.getSName();


// -----------------------------
// 생성자 메소드 : 객체가 생성될 때 자동으로 호출되는 특수한 메소드
// -----------------------------
class Whale {
    // public name: string;
    // 생성자 메소드
    // 객체의 인스턴스 생성 시 실행되어야 하는 작업들을 위해서 사용
    // constructor(name: string) {
    //     // this.name은 위쪽에 정의된 내(Whale)가 가진 name(public name)
    //     // 값으로 들어간 name은 파라미터로 외부에서 받은 name
    //     this.name = name;
    // }
        
    // 생성자 단축 속성(parameter propertise)
    constructor(public name: string) {
        // ---------------
        // this 참조 변수
        // ---------------
        this.name = name;
    }
    public static test(): void {
        console.log('test');
    }        
}
const whale1: Whale = new Whale('라분');
const whale2: Whale = new Whale('상괭이');

// -----------------------------
// 접근 제어 지시자
class Cat {
    // public, private, protected
    num1: number = 1;
    public num2: number = 2; // 공개된
    private num3: number = 3; // 공개되지 않은
    protected num4: number = 4; // 상속 관계 허용
}

const cat: Cat = new Cat();
cat.num1;
cat.num2;
// cat.num3; // error
// cat.num4; // error

class CatChild extends Cat {
    test(): void {
        this.num1;
        this.num2;
        // this.num3; // error
        this.num4;
    }
}