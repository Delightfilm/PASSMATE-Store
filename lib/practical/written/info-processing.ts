import type { WrittenSet } from "../written-types";

/**
 * 정보처리기사 실기(정보처리 실무, 필답형 2시간 30분) 답안 연습.
 * 코드·SQL 문항은 PASSMATE가 새로 작성한 프로그램이며 Java 21·Python 3.12·sqlite3로 실행해 출력을 확인했다.
 * C 문항은 같은 의미의 Python 프로그램으로 결과를 대조했다. 용어 문항은 사실 검수를 마친 필기 원고(iz)의 개념을 근거로 한다.
 */

const SCORE_TABLE = {
  caption: "SCORE 테이블",
  head: ["STU_ID", "SUBJECT", "POINTS"],
  rows: [
    ["1", "DB", "80"],
    ["1", "NET", "55"],
    ["2", "DB", "90"],
    ["2", "NET", "70"],
    ["2", "SEC", "65"],
    ["3", "DB", "60"],
    ["3", "SEC", "85"],
    ["4", "NET", "75"],
    ["5", "DB", "95"],
  ],
};

export const infoProcessingSet: WrittenSet = {
  slug: "정보처리기사",
  subject: "정보처리 실무",
  timeLimitSeconds: 9000,
  items: [
    {
      id: "ip-01",
      area: "프로그래밍 언어 활용",
      points: 9,
      prompt: "다음 Java 프로그램을 실행했을 때 출력 결과를 쓰시오.",
      code: {
        lang: "java",
        text: `class Counter {
    static int made = 0;
    int value;

    Counter(int start) {
        value = start;
        made++;
    }

    int next() {
        value += made;
        return value;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter a = new Counter(1);
        int x = a.next();
        Counter b = new Counter(10);
        int y = b.next();
        int z = a.next();
        System.out.println(x + " " + y + " " + z + " " + Counter.made);
    }
}`,
      },
      blanks: [{ kind: "text", label: "출력 결과", accept: ["2 12 4 2"] }],
      explanation:
        "made는 static 변수라서 모든 Counter 객체가 하나를 함께 쓰고, value는 객체마다 따로 있는 인스턴스 변수다. a를 만들면 made가 1이 되고 a.next()는 1+1=2를 돌려주므로 x는 2다. b를 만들면 made가 2로 늘고 b.next()는 10+2=12이므로 y는 12다. 다시 a.next()를 부르면 a의 value 2에 현재 made 2를 더해 z는 4가 된다. 마지막의 Counter.made는 2이므로 출력은 2 12 4 2다.",
      basis: "자체 작성 코드, Java 21 실행 검증(ip01/out.txt). 원고 1-6 클래스·인스턴스·상태, 1-19 Java 정적 멤버 구별",
    },
    {
      id: "ip-02",
      area: "프로그래밍 언어 활용",
      points: 9,
      prompt: "다음 Java 프로그램을 실행했을 때 출력 결과를 쓰시오. 출력이 두 줄이면 줄 순서대로 쓰고, 줄바꿈은 공백으로 써도 된다.",
      code: {
        lang: "java",
        text: `class Parent {
    Parent() {
        System.out.print("P");
    }

    int calc(int x) {
        return x + 1;
    }

    int calc(int x, int y) {
        return calc(x) + y;
    }
}

class Child extends Parent {
    Child() {
        System.out.print("C");
    }

    @Override
    int calc(int x) {
        return x * 10;
    }
}

public class Main {
    public static void main(String[] args) {
        Parent p = new Child();
        System.out.println();
        System.out.println(p.calc(2) + p.calc(3, 4));
    }
}`,
      },
      blanks: [{ kind: "text", label: "출력 결과", accept: ["PC 54", "PC\n54"] }],
      explanation:
        "자식 생성자에 super()를 쓰지 않아도 컴파일러가 부모 기본 생성자 호출을 첫 줄에 넣으므로 P가 먼저, C가 다음에 출력되고 println()으로 줄이 바뀐다. 변수 p는 Parent 타입이지만 실제 객체는 Child이므로 재정의(오버라이딩)된 calc(int)는 Child의 것이 실행되어 p.calc(2)는 20이다. calc(int, int)는 Parent에만 있는 오버로딩 메서드인데, 그 안의 calc(x) 호출도 실제 객체 기준으로 Child의 calc가 실행되어 30+4=34가 된다. 따라서 20+34=54가 두 번째 줄에 출력된다.",
      basis: "자체 작성 코드, Java 21 실행 검증(ip02/out.txt). 원고 1-7 상속·재정의·다형성, 1-19 Base·Child 재정의 예",
    },
    {
      id: "ip-03",
      area: "프로그래밍 언어 활용",
      points: 8,
      prompt: "다음 Java 프로그램을 실행했을 때 출력 결과를 쓰시오.",
      code: {
        lang: "java",
        text: `public class Main {
    public static void main(String[] args) {
        int[] a = {5, 2, 8, 1, 9, 3};
        int swaps = 0;
        for (int i = 0; i < a.length - 1; i++) {
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                    swaps++;
                }
            }
            if (i == 1) break;
        }
        for (int v : a) System.out.print(v + " ");
        System.out.println(swaps);
    }
}`,
      },
      blanks: [{ kind: "text", label: "출력 결과", accept: ["2 1 5 3 8 9 5"] }],
      explanation:
        "이웃한 두 값을 비교해 앞이 크면 바꾸는 버블 정렬인데, i가 1인 회전을 마치면 break로 멈추므로 두 회전만 실행된다. 첫 회전(i=0)에서 5와 2, 8과 1, 9와 3을 바꿔 배열은 2 5 1 8 3 9가 되고 교환은 3번이다. 두 번째 회전(i=1)은 j가 0부터 3까지 비교하며 5와 1, 8과 3을 바꿔 2 1 5 3 8 9가 되고 교환은 모두 5번이다. 배열 값을 공백과 함께 출력한 뒤 교환 횟수 5를 출력한다.",
      basis: "자체 작성 코드, Java 21 실행 검증(ip03/out.txt). 원고 1-14 반복문·종료 조건, 1-16 목록·인덱스, 1-41 자료구조·알고리즘",
    },
    {
      id: "ip-04",
      area: "프로그래밍 언어 활용",
      points: 8,
      prompt: "다음 Python 프로그램을 실행했을 때 출력 결과를 쓰시오.",
      code: {
        lang: "python",
        text: `s = "PASSMATE2026"
a = s[::-2]
b = s[2:8:3]
c = s[-4:].replace("0", "x")
print(a, b, c, s.count("A"))`,
      },
      blanks: [{ kind: "text", label: "출력 결과", accept: ["60EASA SA 2x26 2"] }],
      explanation:
        "문자열 PASSMATE2026의 인덱스는 0부터 11까지다. s[::-2]는 마지막 인덱스 11부터 2씩 거꾸로 11, 9, 7, 5, 3, 1번 문자를 모아 60EASA가 된다. s[2:8:3]은 2번부터 8번 앞까지 3칸씩이므로 2번과 5번 문자 S, A를 모아 SA다. s[-4:]는 끝의 네 글자 2026이고 replace로 0을 x로 바꿔 2x26이 된다. count(\"A\")는 A가 1번과 5번에 있으므로 2다. print는 인자 사이에 공백을 넣어 출력한다.",
      basis: "자체 작성 코드, Python 3.12(python -I) 실행 검증(ip04.out.txt). 원고 1-16 목록·문자열·인덱스",
    },
    {
      id: "ip-05",
      area: "프로그래밍 언어 활용",
      points: 8,
      prompt: "다음 Python 프로그램을 실행했을 때 출력 결과를 쓰시오.",
      code: {
        lang: "python",
        text: `memo = {}

def f(n):
    if n in memo:
        return memo[n]
    if n <= 2:
        result = 1
    else:
        result = f(n - 1) + f(n - 2)
    memo[n] = result
    return result

print(f(7), len(memo), sum(memo.values()))`,
      },
      blanks: [{ kind: "text", label: "출력 결과", accept: ["13 7 33"] }],
      explanation:
        "f는 피보나치 수를 재귀로 구하면서 한 번 계산한 값을 사전 memo에 저장해 다시 계산하지 않는다. f(1)과 f(2)는 1이고 이후 f(3)=2, f(4)=3, f(5)=5, f(6)=8, f(7)=13이다. f(7)을 계산하는 동안 1부터 7까지의 키가 한 번씩 memo에 저장되므로 len(memo)는 7이다. 저장된 값의 합은 1+1+2+3+5+8+13=33이다. 따라서 13 7 33이 출력된다.",
      basis: "자체 작성 코드, Python 3.12(python -I) 실행 검증(ip05.out.txt). 원고 1-15 함수·반환값, 1-17 사전",
    },
    {
      id: "ip-06",
      area: "프로그래밍 언어 활용",
      points: 9,
      prompt: "다음 C 프로그램을 실행했을 때 출력 결과를 쓰시오. 출력이 두 줄이면 줄 순서대로 쓰고, 줄바꿈은 공백으로 써도 된다.",
      code: {
        lang: "c",
        text: `#include <stdio.h>

void rotate(int *p, int n) {
    int first = p[0];
    for (int i = 0; i < n - 1; i++) {
        p[i] = p[i + 1];
    }
    p[n - 1] = first;
}

int main(void) {
    int a[5] = {1, 2, 3, 4, 5};
    int *q = a + 1;
    rotate(q, 3);
    *(q + 3) += *q;
    printf("%d %d %d\\n", a[1], a[3], a[4]);
    printf("%d\\n", q[2] - a[0]);
    return 0;
}`,
      },
      blanks: [{ kind: "text", label: "출력 결과", accept: ["3 2 8 1", "3 2 8\n1"] }],
      explanation:
        "q는 a + 1, 즉 a[1]의 주소이므로 q[i]는 a[i+1]과 같다. rotate(q, 3)은 a[1]부터 세 칸 2, 3, 4를 왼쪽으로 한 칸씩 당기고 맨 앞 값을 끝에 넣어 3, 4, 2로 만든다. 배열은 1 3 4 2 5가 된다. *(q + 3)은 a[4]이고 *q는 a[1]인 3이므로 a[4]는 5+3=8이 된다. 첫 줄은 a[1], a[3], a[4]인 3 2 8이다. q[2]는 a[3]인 2이고 a[0]은 1이므로 둘째 줄은 1이다.",
      basis: "자체 작성 코드. C 컴파일러가 없어 같은 의미의 Python 프로그램(ip06_equiv.py, 포인터를 배열 오프셋으로 표현)으로 실행 검증하고 손 추적과 대조. 원고 1-19 C 자료형·함수",
    },
    {
      id: "ip-07",
      area: "SQL 응용",
      points: 8,
      prompt: "다음 SCORE 테이블에 SQL을 실행했을 때 출력되는 값을 쓰시오.",
      table: SCORE_TABLE,
      code: {
        lang: "sql",
        text: `SELECT SUM(POINTS)
FROM SCORE
WHERE STU_ID IN (SELECT STU_ID FROM SCORE WHERE SUBJECT = 'SEC')
  AND POINTS >= 70;`,
      },
      blanks: [{ kind: "number", label: "출력 값", answer: 245, abs: 0 }],
      explanation:
        "서브쿼리는 SUBJECT가 SEC인 행의 학번을 고르므로 결과는 2와 3이다. 바깥 쿼리는 학번이 2 또는 3이면서 POINTS가 70 이상인 행만 남긴다. 학번 2의 DB 90과 NET 70이 남고(70은 70 이상이므로 포함), SEC 65는 빠진다. 학번 3은 SEC 85만 남고 DB 60은 빠진다. 남은 값의 합은 90+70+85=245다.",
      basis: "자체 작성 SQL, Python sqlite3 실행 검증(ip07_08_sql.out.txt). 원고 1-30 SELECT·조건, 1-31 서브쿼리, 1-32 집계",
    },
    {
      id: "ip-08",
      area: "SQL 응용",
      points: 8,
      prompt:
        "다음 SCORE 테이블에서 두 과목 이상 응시한 학생의 학번과 응시 과목 수를 조회하려고 한다. ①에 들어갈 SQL 키워드를 쓰고, 완성한 SQL을 실행했을 때 출력되는 행의 수를 쓰시오.",
      table: SCORE_TABLE,
      code: {
        lang: "sql",
        text: `SELECT STU_ID, COUNT(*) AS CNT
FROM SCORE
GROUP BY STU_ID
(  ①  ) COUNT(*) >= 2;`,
      },
      blanks: [
        { kind: "text", label: "① 키워드", accept: ["HAVING"] },
        { kind: "number", label: "출력 행 수", answer: 3, abs: 0, unit: "행" },
      ],
      explanation:
        "WHERE는 그룹을 만들기 전의 행 조건이고, GROUP BY로 묶은 그룹에 거는 조건은 HAVING으로 쓴다. COUNT(*) 같은 집계 함수는 WHERE에 쓸 수 없다. 학번별 행 수는 1번 2개, 2번 3개, 3번 2개, 4번 1개, 5번 1개이므로 2개 이상인 그룹은 1, 2, 3번 세 개다. 따라서 3행이 출력된다.",
      basis: "자체 작성 SQL, Python sqlite3 실행 검증(ip07_08_sql.out.txt, WHERE 대입 시 집계 오류 확인 포함). 원고 1-32 GROUP BY·HAVING",
    },
    {
      id: "ip-09",
      area: "데이터 입출력 구현",
      points: 8,
      prompt:
        "수강(학번, 학생이름, 학과코드, 학과명, 과목코드, 과목명, 점수) 릴레이션의 기본키는 (학번, 과목코드)이고 제1정규형을 만족한다. 함수 종속은 학번 → 학생이름, 학과코드 / 과목코드 → 과목명 / 학과코드 → 학과명 / (학번, 과목코드) → 점수이다. ① 학생이름처럼 기본키의 일부(학번)에만 종속하는 부분 함수 종속을 제거해 분해하면 만족하게 되는 정규형을 쓰시오. ② 분해된 학생(학번, 학생이름, 학과코드, 학과명)에 남은 학번 → 학과코드 → 학과명 형태의 이행 함수 종속을 제거하면 만족하게 되는 정규형을 쓰시오.",
      blanks: [
        { kind: "text", label: "① 정규형", accept: ["제2정규형", "2정규형", "2NF", "제2 정규형", "Second Normal Form"] },
        { kind: "text", label: "② 정규형", accept: ["제3정규형", "3정규형", "3NF", "제3 정규형", "Third Normal Form"] },
      ],
      explanation:
        "제2정규형은 제1정규형을 만족하면서 기본키가 아닌 속성이 후보키의 일부에만 종속되는 부분 함수 종속이 없는 상태다. 학생이름·학과코드는 학번에만, 과목명은 과목코드에만 종속하므로 학생과 과목 자료를 떼어 내면 제2정규형이 된다. 제3정규형은 학번 → 학과코드 → 학과명처럼 키가 아닌 속성을 거쳐 결정되는 이행 함수 종속을 없앤 상태다. 학과코드와 학과명을 학과 릴레이션으로 분리하면 제3정규형을 만족한다.",
      basis: "원고 1-27 함수 종속·정규화(제2정규형 부분 종속, 제3정규형 sid → dept_id → dept_name 예), SHEET 정규화 항목",
    },
    {
      id: "ip-10",
      area: "서버프로그램 구현",
      points: 8,
      prompt:
        "모듈 설계 품질에 관한 설명이다. 빈칸 ①, ②에 들어갈 용어를 쓰시오. (①)은 한 모듈 내부의 요소들이 하나의 책임에 얼마나 관련되어 있는지를 나타내고, (②)는 모듈 사이의 의존 관계가 얼마나 강하고 복잡한지를 나타낸다. 일반적으로 (①)은 높게, (②)는 낮게 설계하는 것이 변경의 영향을 줄이는 데 유리하다.",
      blanks: [
        { kind: "text", label: "①", accept: ["응집도", "Cohesion", "모듈 응집도"] },
        { kind: "text", label: "②", accept: ["결합도", "Coupling", "모듈 결합도"] },
      ],
      explanation:
        "응집도는 한 모듈 안의 요소들이 하나의 책임을 위해 얼마나 밀접하게 모여 있는지를 뜻한다. 결합도는 모듈과 모듈이 서로 얼마나 강하게 의존하는지를 뜻한다. 계산 모듈에 화면 표시나 파일 삭제를 섞지 않으면 응집도가 높아지고, 다른 모듈의 내부 자료를 직접 바꾸지 않고 명시적 인터페이스로만 주고받으면 결합도가 낮아진다. 그래서 높은 응집도와 낮은 결합도가 좋은 모듈 설계의 일반 원칙이다.",
      basis: "원고 1-5 설계 모델·모듈(응집도·결합도 정의와 높은 응집도·낮은 결합도 원칙)",
    },
    {
      id: "ip-11",
      area: "애플리케이션 테스트 관리",
      points: 8,
      prompt:
        "테스트 기법에 관한 물음에 답하시오. ① 코드와 제어 흐름 등 프로그램의 내부 구조를 기준으로 테스트를 설계하고, 문장 커버리지·분기 커버리지로 실행 정도를 확인하는 테스트를 무엇이라 하는지 쓰시오. ② 내부 구조가 아니라 명세에 따른 동작을 기준으로 테스트를 설계하는 블랙박스 테스트 기법을 두 가지 쓰시오.",
      blanks: [
        {
          kind: "text",
          label: "① 테스트 이름",
          accept: ["화이트박스 테스트", "화이트박스", "화이트박스 검사", "White Box Test", "White Box Testing", "White Box", "구조 기반 테스트"],
        },
        {
          kind: "list",
          label: "② 블랙박스 테스트 기법 (두 가지)",
          count: 2,
          options: [
            ["동등분할", "동등 분할", "동치분할", "동치 분할", "동등분할 테스트", "동치분할 테스트", "동등분할 검사", "동치분할 검사", "동치 클래스 분할", "Equivalence Partitioning"],
            ["경계값 분석", "경계값분석", "경계값 분석 테스트", "경계값 분석 검사", "경계값 테스트", "Boundary Value Analysis"],
            ["원인-결과 그래프", "원인 결과 그래프", "원인-효과 그래프", "원인 효과 그래프", "원인-결과 그래프 검사", "Cause-Effect Graph"],
            ["결정 테이블 테스트", "결정 테이블", "의사결정 테이블", "Decision Table"],
            ["상태 전이 테스트", "상태 전이", "State Transition"],
            ["오류 예측", "오류 예측 검사", "Error Guessing"],
            ["비교 검사", "비교 테스트", "Comparison Testing"],
          ],
        },
      ],
      explanation:
        "화이트박스 테스트는 코드·제어 흐름 같은 내부 구조를 기준으로 시험을 설계하고, 실행한 문장이나 분기의 비율인 커버리지로 실행 정도를 잰다. 블랙박스 테스트는 명세에 맞게 동작하는지를 기준으로 한다. 대표 기법인 동등분할은 같은 취급을 받는 입력 집합으로 나누어 대표값을 고르고, 경계값 분석은 범위의 경계 부근 값을 중심으로 입력을 고른다. 원인-결과 그래프, 결정 테이블, 상태 전이, 오류 예측, 비교 검사도 블랙박스 기법으로 인정한다.",
      basis: "원고 1-8 테스트 수준·블랙박스·화이트박스(동등분할·경계값 분석, 문장·분기 커버리지). 그 밖의 인정 답(원인-결과 그래프 등)은 블랙박스 기법의 일반 분류로 채점 범위만 넓힘",
    },
    {
      id: "ip-12",
      area: "소프트웨어 개발 보안 구축",
      points: 9,
      prompt:
        "다음 설명에 해당하는 웹 공격의 이름을 각각 쓰시오. ① 로그인한 사용자의 인증 상태(세션 쿠키 등)를 이용해, 사용자가 의도하지 않은 상태 변경 요청(비밀번호 변경, 글 등록 등)을 서버에 보내게 하는 공격 ② 공격자가 입력한 스크립트가 웹 페이지 출력에 섞여 다른 사용자의 브라우저에서 실행되는 공격 ③ 로그인 폼 등의 입력값이 SQL 문의 일부로 해석되어 의도하지 않은 조회나 변경이 실행되는 공격",
      blanks: [
        {
          kind: "text",
          label: "①",
          accept: ["CSRF", "XSRF", "사이트 간 요청 위조", "크로스 사이트 요청 위조", "Cross-Site Request Forgery"],
        },
        {
          kind: "text",
          label: "②",
          accept: ["XSS", "크로스 사이트 스크립팅", "사이트 간 스크립팅", "Cross-Site Scripting"],
        },
        {
          kind: "text",
          label: "③",
          accept: ["SQL 인젝션", "SQL 삽입", "SQL Injection", "SQLi", "SQL 인젝션 공격", "SQL 삽입 공격"],
        },
      ],
      explanation:
        "CSRF(사이트 간 요청 위조)는 사용자가 이미 인증된 상태를 악용해 원치 않는 상태 변경 요청을 보내게 하며, 프레임워크의 보호 기능·토큰·출처 확인 등을 조건에 맞게 함께 적용해 막는다. XSS(크로스 사이트 스크립팅)는 입력 자료가 브라우저에서 실행 가능한 스크립트로 해석되는 문제로, 출력 위치의 문맥에 맞는 처리로 막는다. SQL 인젝션은 입력 자료가 SQL 명령으로 해석되는 문제로, 문자열을 이어 붙이지 않고 값을 바인딩하는 방식으로 막는다.",
      basis: "원고 1-53 공격 유형(인젝션·XSS, CSRF), 1-25 XSS 출력 문맥 방어, SHEET 보안 항목",
    },
  ],
};
