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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 3,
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
      points: 3,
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
      points: 4,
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
      points: 3,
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
      points: 3,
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
      points: 3,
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
      points: 2,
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
      points: 2,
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
      points: 2,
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
    {
      id: "ip-13",
      area: "SQL 응용",
      points: 4,
      prompt:
        "다음 STOCK 테이블에 SQL 문을 위에서부터 차례로 실행했다(SQLite 기준, 자동 확정 없이 BEGIN으로 트랜잭션을 시작한다). 마지막 SELECT 문이 출력하는 두 값을 순서대로 쓰시오.",
      table: {
        caption: "STOCK 테이블 (실행 전)",
        head: ["ITEM", "QTY"],
        rows: [
          ["A", "10"],
          ["B", "5"],
          ["C", "0"],
        ],
      },
      code: {
        lang: "sql",
        text: `BEGIN;
UPDATE STOCK SET QTY = QTY - 3 WHERE ITEM = 'A';
DELETE FROM STOCK WHERE QTY = 0;
ROLLBACK;

BEGIN;
UPDATE STOCK SET QTY = QTY + 2 WHERE QTY < 6;
COMMIT;

SELECT COUNT(*), SUM(QTY) FROM STOCK;`,
      },
      blanks: [
        { kind: "number", label: "COUNT(*)", answer: 3, abs: 0, unit: "행" },
        { kind: "number", label: "SUM(QTY)", answer: 19, abs: 0 },
      ],
      explanation:
        "첫 트랜잭션에서 A를 7로 줄이고 QTY가 0인 C를 지웠지만 ROLLBACK으로 현재 트랜잭션의 변경이 모두 취소되어 표는 A 10, B 5, C 0으로 돌아간다. 두 번째 트랜잭션은 QTY가 6보다 작은 B와 C에 2씩 더해 B 7, C 2로 만들고 COMMIT으로 확정한다. 따라서 행은 3개이고 합계는 10+7+2=19다. 이미 확정한 변경은 나중의 새 ROLLBACK으로 되돌리는 대상이 아니라는 점도 함께 기억한다.",
      basis: "자체 작성 SQL, Python 3.12 sqlite3(isolation_level=None, python -I) 실행 검증(ipx/sql13_15.out.txt). 원고 1-35 BEGIN·COMMIT·ROLLBACK, 1-33 UPDATE·DELETE",
    },
    {
      id: "ip-14",
      area: "SQL 응용",
      points: 4,
      prompt:
        "다음 EMP 테이블에 SQL을 실행했다. 결과에서 ① ID가 1인 행의 RK 값, ② ID가 3인 행의 RN 값, ③ ID가 5인 행의 RK 값을 쓰시오.",
      table: {
        caption: "EMP 테이블",
        head: ["ID", "DEPT", "SAL"],
        rows: [
          ["1", "D1", "300"],
          ["2", "D1", "500"],
          ["3", "D1", "500"],
          ["4", "D2", "400"],
          ["5", "D2", "200"],
        ],
      },
      code: {
        lang: "sql",
        text: `SELECT ID,
       RANK() OVER (PARTITION BY DEPT ORDER BY SAL DESC) AS RK,
       ROW_NUMBER() OVER (PARTITION BY DEPT ORDER BY SAL DESC, ID) AS RN
FROM EMP
ORDER BY ID;`,
      },
      blanks: [
        { kind: "number", label: "① ID 1의 RK", answer: 3, abs: 0 },
        { kind: "number", label: "② ID 3의 RN", answer: 2, abs: 0 },
        { kind: "number", label: "③ ID 5의 RK", answer: 2, abs: 0 },
      ],
      explanation:
        "PARTITION BY DEPT로 부서마다 따로 순위를 매긴다. D1에서 SAL 내림차순은 500(ID 2), 500(ID 3), 300(ID 1)이다. RANK는 같은 값에 같은 순위를 주고 다음 순위를 건너뛰므로 ID 2와 3은 1위, ID 1은 3위다. ROW_NUMBER는 동점이어도 연속 번호를 주며 동점의 순서는 ID로 정했으므로 ID 2가 1, ID 3이 2, ID 1이 3이다. D2에서는 400(ID 4)이 1위, 200(ID 5)이 2위다. 윈도우 함수는 GROUP BY와 달리 행 수를 줄이지 않고 5행을 모두 출력한다.",
      basis: "자체 작성 SQL, Python 3.12 sqlite3(python -I) 실행 검증(ipx/sql13_15.out.txt). 원고 1-43 윈도우 함수(ROW_NUMBER·RANK, PARTITION BY)",
    },
    {
      id: "ip-15",
      area: "SQL 응용",
      points: 3,
      prompt:
        "다음 SQL을 SQLite에서 차례로 실행했다. 마지막 SELECT 문이 출력하는 두 값(V_HIGH의 AMT 합, T_HIGH의 AMT 합)을 순서대로 쓰시오.",
      code: {
        lang: "sql",
        text: `CREATE TABLE PRICE(CODE INTEGER PRIMARY KEY, AMT INTEGER NOT NULL);
INSERT INTO PRICE VALUES (1, 100), (2, 200), (3, 300);

CREATE VIEW V_HIGH AS SELECT CODE, AMT FROM PRICE WHERE AMT >= 200;
CREATE TABLE T_HIGH AS SELECT CODE, AMT FROM PRICE WHERE AMT >= 200;

UPDATE PRICE SET AMT = 250 WHERE CODE = 1;
DELETE FROM PRICE WHERE CODE = 3;

SELECT (SELECT SUM(AMT) FROM V_HIGH), (SELECT SUM(AMT) FROM T_HIGH);`,
      },
      blanks: [
        { kind: "number", label: "V_HIGH의 합", answer: 450, abs: 0 },
        { kind: "number", label: "T_HIGH의 합", answer: 500, abs: 0 },
      ],
      explanation:
        "뷰는 SELECT 정의에 이름을 붙인 것이라 조회할 때마다 현재 PRICE를 다시 읽는다. 변경 뒤 PRICE는 (1, 250), (2, 200)이므로 V_HIGH는 두 행 모두 조건을 만족해 250+200=450이다. CREATE TABLE ... AS SELECT는 그 순간의 조회 결과로 별도 테이블을 만들므로 처음 복사한 (2, 200), (3, 300)이 그대로 남아 500이다. 이렇게 만든 T_HIGH에는 원본의 기본키 같은 제약조건도 자동으로 복제되지 않는다.",
      basis: "자체 작성 SQL, Python 3.12 sqlite3(python -I) 실행 검증(ipx/sql13_15.out.txt, T_HIGH pk 0 확인 포함). 원고 1-34 뷰·CTAS 구별, 1-33 UPDATE·DELETE",
    },
    {
      id: "ip-16",
      area: "프로그래밍 언어 활용",
      points: 3,
      prompt: "다음 Python 프로그램을 실행했을 때 출력되는 첫째 줄 전체와 둘째 줄의 세 값을 차례로 쓰시오.",
      code: {
        lang: "python",
        text: `calls = []

def f(x):
    calls.append(x)
    return x > 2

r1 = f(1) and f(5)
r2 = f(3) or f(9)
r3 = not f(0) and f(4)
print(r1, r2, r3, calls)
print(-7 // 3, 17 % 5, 2 + 3 * 4 // 5)`,
      },
      blanks: [
        { kind: "text", label: "첫째 줄 출력", accept: ["False True True [1, 3, 0, 4]"] },
        { kind: "number", label: "둘째 줄 첫 번째 값", answer: -3, abs: 0 },
        { kind: "number", label: "둘째 줄 두 번째 값", answer: 2, abs: 0 },
        { kind: "number", label: "둘째 줄 세 번째 값", answer: 4, abs: 0 },
      ],
      explanation:
        "and와 or는 왼쪽부터 평가하고 결과가 정해지면 뒤를 평가하지 않는다(단락 평가). f(1)은 False이므로 and 뒤의 f(5)는 호출되지 않아 r1은 False다. f(3)은 True이므로 or 뒤의 f(9)는 호출되지 않아 r2는 True다. not은 and보다 먼저 결합하므로 not f(0)이 먼저 계산되고, f(0)이 False라서 True가 된 뒤 f(4)까지 호출되어 r3은 True다. 호출 기록은 [1, 3, 0, 4]다. 둘째 줄에서 //는 바닥 나눗셈이라 -7 // 3은 -3, 17 % 5는 2다. 3 * 4 // 5는 곱셈과 바닥 나눗셈을 왼쪽부터 계산해 12 // 5 = 2이고 2를 더해 4가 된다.",
      basis: "자체 작성 코드, Python 3.12(python -I) 실행 검증(ipx/ip16.out.txt). 원고 1-12 연산자·평가 순서·단락 평가, 1-19 Python 음수 바닥 나눗셈",
    },
    {
      id: "ip-17",
      area: "프로그래밍 언어 활용",
      points: 4,
      prompt: "다음 Java 프로그램을 실행했을 때 첫째 줄에 출력되는 네 값과 둘째 줄에 출력되는 값을 차례로 쓰시오.",
      code: {
        lang: "java",
        text: `public class Main {
    static int safeDiv(int a, int b) {
        try {
            return a / b;
        } catch (ArithmeticException e) {
            return -100;
        }
    }

    public static void main(String[] args) {
        int[] xs = {7, -7, 9};
        int[] ys = {3, 3, 0};
        int total = 0;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < xs.length; i++) {
            int r = safeDiv(xs[i], ys[i]);
            sb.append(r).append(" ");
            total += r;
        }
        System.out.println(sb.toString() + total);
        System.out.println(7 % 3 + 7 / 2 * 2);
    }
}`,
      },
      blanks: [
        { kind: "number", label: "첫째 줄 첫 번째 값", answer: 2, abs: 0 },
        { kind: "number", label: "첫째 줄 두 번째 값", answer: -2, abs: 0 },
        { kind: "number", label: "첫째 줄 세 번째 값", answer: -100, abs: 0 },
        { kind: "number", label: "첫째 줄 네 번째 값", answer: -100, abs: 0 },
        { kind: "number", label: "둘째 줄 값", answer: 7, abs: 0 },
      ],
      explanation:
        "Java의 int 나눗셈은 소수 부분을 0 방향으로 버리므로 7 / 3은 2, -7 / 3은 -2다(Python의 -7 // 3 = -3과 다르다). 9 / 0처럼 정수를 0으로 나누면 ArithmeticException이 발생하고, catch가 이를 잡아 -100을 돌려준다. 세 결과 2, -2, -100을 공백과 함께 이어 붙인 뒤 합계 2-2-100=-100을 붙여 첫 줄은 2 -2 -100 -100이다. 둘째 줄은 7 % 3 = 1, 7 / 2 * 2 = 3 * 2 = 6이므로 1+6=7이다.",
      basis: "자체 작성 코드, Java 21 실행 검증(ipx/ip17/out.txt). 원고 1-19 Java 정수 나눗셈(0 방향 버림)·0 제수 ArithmeticException, 1-22 예외 처리",
    },
    {
      id: "ip-18",
      area: "프로그래밍 언어 활용",
      points: 3,
      prompt: "다음 C 프로그램을 실행했을 때 출력 결과를 쓰시오. 출력이 두 줄이면 줄 순서대로 쓰고, 줄바꿈은 공백으로 써도 된다.",
      code: {
        lang: "c",
        text: `#include <stdio.h>

int sum_div(int *p, int n, int d);

int main(void) {
    int v[4] = {9, -9, 14, 5};
    int *p = v + 1;
    printf("%d %d\\n", sum_div(v, 4, 4), *(p + 2) / 2);
    printf("%d\\n", sum_div(p, 2, 3));
    return 0;
}

int sum_div(int *p, int n, int d) {
    int s = 0;
    for (int i = 0; i < n; i++) {
        s += p[i] / d;
    }
    return s;
}`,
      },
      blanks: [{ kind: "text", label: "출력 결과", accept: ["4 2 1", "4 2\n1"] }],
      explanation:
        "sum_div는 앞에 함수 원형으로 선언하고 정의는 main 뒤에 두었다. C의 정수 나눗셈은 소수 부분을 0 방향으로 버린다. sum_div(v, 4, 4)는 9/4=2, -9/4=-2, 14/4=3, 5/4=1을 더해 4다. p는 v[1]의 주소이므로 *(p + 2)는 v[3]인 5이고 5/2=2다. 둘째 줄의 sum_div(p, 2, 3)은 p[0]=v[1]=-9와 p[1]=v[2]=14를 3으로 나눠 -3+4=1이다.",
      basis: "자체 작성 코드. C 컴파일러가 없어 같은 의미의 Python 프로그램(ipx/ip18_equiv.py, 0 방향 버림 나눗셈과 포인터 오프셋을 그대로 표현)으로 실행 검증하고 손 추적과 대조. 원고 1-19 C17 함수 원형·정수 나눗셈·배열 포인터",
    },
    {
      id: "ip-19",
      area: "데이터 입출력 구현",
      points: 4,
      prompt:
        "다음은 CSV 자료를 정제하는 Python 프로그램이다. 실행했을 때 ① 첫째 줄 출력과 ② 둘째 줄 출력을 쓰시오.",
      code: {
        lang: "python",
        text: `import csv
import io

text = "code,qty\\nA,3\\nB,x\\nA,4\\nC,-1\\nD,7\\n"
ok = {}
errs = []
for row in csv.DictReader(io.StringIO(text)):
    try:
        qty = int(row["qty"])
    except ValueError:
        errs.append("format")
        continue
    if row["code"] in ok:
        errs.append("dup")
    elif qty < 0:
        errs.append("range")
    else:
        ok[row["code"]] = qty
print(len(ok), sum(ok.values()), errs)
print(round(len(errs) / (len(ok) + len(errs)) * 100, 1))`,
      },
      blanks: [
        { kind: "text", label: "① 첫째 줄", accept: ["2 10 ['format', 'dup', 'range']", "2 10 [format, dup, range]"] },
        { kind: "text", label: "② 둘째 줄", accept: ["60.0"] },
      ],
      explanation:
        "DictReader는 첫 줄 code,qty를 헤더로 읽고 자료 5행을 사전으로 돌려준다. A,3은 정상으로 저장된다. B,x는 int 변환에 실패해 format으로 기록하고 continue로 다음 행으로 넘어간다. A,4는 이미 저장된 코드라 덮어쓰지 않고 dup으로 분리한다. C,-1은 변환은 되지만 허용 범위를 벗어나 range다. D,7은 정상이다. 정상 2행의 합은 3+7=10이다. 오류 비율의 분모는 입력 행 수 5이므로 3/5×100=60.0이다. 변환 실패를 0으로 숨기거나 중복을 임의로 덮어쓰지 않는 정제 규칙이다.",
      basis: "자체 작성 코드, Python 3.12(python -I) 실행 검증(ipx/ip19.out.txt). 원고 1-47 ETL·CSV 정제·중복·범위와 오류 비율(분모는 입력 행 수), 1-22 형식 오류와 범위 위반 구별",
    },
    {
      id: "ip-20",
      area: "응용 SW 기초 기술 활용",
      points: 3,
      prompt:
        "IPv4 주소 192.0.2.70/27이 속한 서브넷에 대해 ① 네트워크 주소, ② 서브넷 마스크, ③ 브로드캐스트 주소, ④ 이 서브넷의 전체 주소 수(네트워크 주소와 브로드캐스트 주소 포함)를 쓰시오.",
      blanks: [
        { kind: "text", label: "① 네트워크 주소", accept: ["192.0.2.64", "192.0.2.64/27"] },
        { kind: "text", label: "② 서브넷 마스크", accept: ["255.255.255.224"] },
        { kind: "text", label: "③ 브로드캐스트 주소", accept: ["192.0.2.95"] },
        { kind: "number", label: "④ 전체 주소 수", answer: 32, abs: 0, unit: "개" },
      ],
      showWork: true,
      explanation:
        "/27은 앞 27비트가 네트워크 접두부이므로 호스트 부분은 32-27=5비트이고 전체 주소는 2^5=32개다. 마지막 옥텟에서 앞 3비트가 네트워크 쪽이라 마스크는 128+64+32=224, 즉 255.255.255.224다. 32개씩 나뉘므로 70은 64~95 구간에 속하고 네트워크 주소는 192.0.2.64, 브로드캐스트 주소는 192.0.2.95다. 일반적인 이 서브넷에서 호스트에 배정하는 범위는 .65~.94이지만, 32는 전체 주소 수이며 모든 접두부 길이에 2를 빼는 규칙을 일반화하지 않는다.",
      basis: "원고 1-4 주소와 접두사·서브넷 마스크(/26 예), 1-3 IPv4 /n 전체 주소 수. Python ipaddress(python -I)로 계산 검증(ipx/calc.out.txt)",
    },
    {
      id: "ip-21",
      area: "응용 SW 기초 기술 활용",
      points: 3,
      prompt:
        "세 작업 P1, P2, P3가 모두 시각 0에 P1, P2, P3 순서로 도착했고 CPU 실행 시간은 각각 6, 2, 4이다. 비선점 방식이며 입출력과 문맥 전환 비용은 없다고 가정한다. ① FCFS(도착 순서)로 실행할 때의 평균 대기 시간과 ② SJF로 실행할 때의 평균 대기 시간을 구하시오.",
      blanks: [
        { kind: "number", label: "① FCFS 평균 대기 시간", answer: 4.667, tolerance: 0.01 },
        { kind: "number", label: "② SJF 평균 대기 시간", answer: 2.667, tolerance: 0.01 },
      ],
      showWork: true,
      explanation:
        "대기 시간은 자기 실행을 시작하기 전에 기다린 시간이다. FCFS는 P1(0~6), P2(6~8), P3(8~12) 순서로 실행되어 대기 시간이 0, 6, 8이고 평균은 14/3≈4.67이다. SJF는 실행 시간이 짧은 P2(0~2), P3(2~6), P1(6~12) 순서라 대기 시간이 0, 2, 6이고 평균은 8/3≈2.67이다. 긴 작업이 앞에 있으면 짧은 작업의 대기가 길어지는 FCFS의 문제를 보여 주는 예이며, 도착 시각·선점 여부가 바뀌면 같은 계산을 그대로 쓰지 않는다.",
      basis: "원고 1-48 FCFS·SJF 비선점 대기 시간(도착 0, 실행 5·3·1 예와 계산 방식). Python(python -I) 계산 검증(ipx/calc.out.txt)",
    },
    {
      id: "ip-22",
      area: "데이터 입출력 구현",
      points: 3,
      prompt:
        "200GB 자료를 0일째에 전체 백업한 뒤 1일째부터 5일째까지 매일 백업한다. 매일 서로 겹치지 않는 20GB씩 기존 자료가 새로 변경되며(전체 크기는 200GB 유지), 압축·중복 제거·메타데이터는 무시한다. 0일째 전체 백업을 포함해 모든 백업을 보관할 때 ① 매일 전체 백업을 하는 경우, ② 매일 증분 백업을 하는 경우, ③ 매일 차등 백업을 하는 경우의 총 백업 용량을 구하시오. ④ 차등 방식에서 5일째 시점으로 복원할 때 필요한 백업을 고르시오.",
      blanks: [
        { kind: "number", label: "① 전체 백업", answer: 1200, abs: 0, unit: "GB" },
        { kind: "number", label: "② 증분 백업", answer: 300, abs: 0, unit: "GB" },
        { kind: "number", label: "③ 차등 백업", answer: 500, abs: 0, unit: "GB" },
        {
          kind: "choice",
          label: "④ 5일째 복원에 필요한 백업",
          options: ["5일째 차등 백업만", "전체 백업 + 5일째 차등 백업", "전체 백업 + 1~5일째 차등 백업 모두", "1~5일째 차등 백업 모두"],
          answer: [1],
        },
      ],
      showWork: true,
      explanation:
        "전체 백업은 매번 200GB를 보관하므로 0~5일째 6회 × 200 = 1,200GB다. 증분 백업은 직전 백업 이후 바뀐 20GB만 보관하므로 200 + 20×5 = 300GB다. 차등 백업은 마지막 전체 백업 이후의 변경분을 모두 담으므로 k일째에 20k GB가 되어 200 + 20×(1+2+3+4+5) = 500GB다. 차등 방식의 복원은 전체 백업과 원하는 시점의 차등 백업 하나만 있으면 되고, 증분 방식은 전체 백업과 그 뒤 증분 체인이 모두 필요하다. 이 수치는 명시한 가정의 비교이며 실제 제품의 용량을 확정하지 않는다.",
      basis: "원고 1-37 전체·증분·차등 정의와 용량 비교(full 100·changed 10·6일 예의 계산 방식), 복원 체인. Python(python -I) 계산 검증(ipx/calc.out.txt)",
    },
    {
      id: "ip-23",
      area: "요구사항 확인",
      points: 3,
      prompt:
        "어떤 학습용 견적 가정에서 개발 규모는 36,000 LOC, 생산성은 600 LOC/인월, 인월당 비용은 4,000,000원이다. ① 필요한 노력(인월), ② 직접 비용(원), ③ 이 노력을 12개월에 균등하게 나눈다고 단순 가정할 때의 평균 인원(명)을 구하시오.",
      blanks: [
        { kind: "number", label: "① 노력", answer: 60, abs: 0, unit: "인월" },
        { kind: "number", label: "② 직접 비용", answer: 240000000, unit: "원" },
        { kind: "number", label: "③ 평균 인원", answer: 5, abs: 0, unit: "명" },
      ],
      showWork: true,
      explanation:
        "노력은 규모 ÷ 생산성 = 36,000 ÷ 600 = 60인월이다. 직접 비용은 60인월 × 4,000,000원 = 240,000,000원이다. 60인월을 12개월에 균등하게 나누면 평균 60 ÷ 12 = 5명이다. LOC·인월·기간·인원·금액은 단위가 서로 다르므로 단위를 맞춰 계산한다. 병렬화·협업·간접비·위험을 무시한 산술 예이므로 실제 견적이나 인원 증감에 따른 일정 보장으로 쓰지 않는다.",
      basis: "원고 1-49 규모·생산성·노력·비용의 단위 계산(20,000 LOC·500 LOC/인월·5,000,000원·8개월 예의 계산 방식). Python(python -I) 계산 검증(ipx/calc.out.txt)",
    },
    {
      id: "ip-24",
      area: "응용 SW 기초 기술 활용",
      points: 2,
      prompt:
        "네트워크에 관한 물음에 답하시오. ① OSI 7계층 중 TCP·UDP와 포트 번호가 속하는 종단 간 전송 계층의 이름을 쓰시오. ② IP처럼 논리 주소와 경로·전달을 담당하는 계층의 이름을 쓰시오. ③ DNS 자원 레코드 중 별칭(alias)이 가리키는 정식 이름을 담는 레코드 유형을 쓰시오.",
      blanks: [
        { kind: "text", label: "① 계층", accept: ["전송 계층", "전송계층", "트랜스포트 계층", "Transport Layer", "Transport", "4계층", "제4계층", "L4"] },
        { kind: "text", label: "② 계층", accept: ["네트워크 계층", "네트워크계층", "Network Layer", "Network", "3계층", "제3계층", "L3"] },
        { kind: "text", label: "③ 레코드 유형", accept: ["CNAME", "CNAME 레코드", "Canonical Name"] },
      ],
      explanation:
        "OSI 4계층인 전송 계층은 종단 간 전송을 맡으며 TCP·UDP·포트가 여기에 속한다. TCP는 연결 지향의 신뢰성 있는 순서화된 바이트 스트림을, UDP는 데이터그램 중심 서비스를 제공한다. 3계층인 네트워크 계층은 IP의 논리 주소 지정과 경로·전달을 다룬다. DNS에서 A 레코드는 IPv4 주소, CNAME은 별칭이 가리키는 정식 이름, NS는 권한 네임서버를 나타낸다.",
      basis: "원고 1-3 OSI 계층 표(4 전송: TCP·UDP·포트, 3 네트워크: IP), 1-4 DNS 자원 레코드(A·CNAME·NS)",
    },
    {
      id: "ip-25",
      area: "데이터 입출력 구현",
      points: 2,
      prompt:
        "관계 데이터베이스의 키에 관한 설명이다. 각 설명에 해당하는 키의 이름을 쓰시오. ① 행을 유일하게 식별하는 속성 집합 중 최소성을 만족하는 키 ② ①의 키 중 설계자가 선택해 대표로 사용하는 키 ③ ①의 키 중 선택되지 않고 남은 키 ④ 다른 릴레이션의 키를 참조하는 참조 제약을 표현하는 키",
      blanks: [
        { kind: "text", label: "①", accept: ["후보키", "후보 키", "Candidate Key"] },
        { kind: "text", label: "②", accept: ["기본키", "기본 키", "주키", "Primary Key", "PK"] },
        { kind: "text", label: "③", accept: ["대체키", "대체 키", "보조키", "Alternate Key"] },
        { kind: "text", label: "④", accept: ["외래키", "외래 키", "외부키", "Foreign Key", "FK"] },
      ],
      explanation:
        "슈퍼키는 행을 유일하게 식별할 수 있는 속성 집합이고, 그중 최소성을 갖춘 것이 후보키다. 후보키 가운데 선택해 대표로 쓰는 것이 기본키이고, 선택되지 않고 남은 후보키가 대체키다. 외래키는 다른 릴레이션의 키를 참조하는 참조 제약을 표현한다. 여러 속성을 조합해 유일성을 정하는 키는 복합키라고 한다.",
      basis: "원고 1-46 키 종류 표(슈퍼키·후보키·기본키·대체키·복합키·외래키), 1-28 기본키·외래키",
    },
    {
      id: "ip-26",
      area: "데이터 입출력 구현",
      points: 2,
      prompt:
        "관계대수와 SQL에 관한 물음에 답하시오. ① 조건을 만족하는 튜플을 고르는 관계대수 연산 σ의 이름을 쓰시오. ② 필요한 속성만 남기는 관계대수 연산 π의 이름을 쓰시오. ③ ②의 연산은 결과에서 중복 튜플을 제거하지만 SQL의 SELECT는 기본적으로 중복을 남길 수 있다. SELECT 결과의 중복 행을 제거할 때 쓰는 키워드를 쓰시오.",
      blanks: [
        { kind: "text", label: "① σ", accept: ["선택", "셀렉트", "Select", "Selection", "선택 연산"] },
        { kind: "text", label: "② π", accept: ["투영", "프로젝트", "Project", "Projection", "투영 연산"] },
        { kind: "text", label: "③ 키워드", accept: ["DISTINCT"] },
      ],
      explanation:
        "관계대수의 선택 σ는 조건을 만족하는 튜플을 고르는 연산으로 SQL WHERE 조건과 비교된다. 투영 π는 필요한 속성만 남기며, 관계는 집합이므로 결과의 중복 튜플이 제거된다. SQL의 SELECT는 기본적으로 중복을 남길 수 있으므로 SELECT DISTINCT로 중복을 제거한다. 출력 순서는 SQL에서 별도로 ORDER BY로 정한다.",
      basis: "원고 1-44 관계대수 표(선택 σ·투영 π, 투영의 중복 제거와 SQL DISTINCT 구별)와 학습 예",
    },
    {
      id: "ip-27",
      area: "SQL 응용",
      points: 2,
      prompt:
        "트랜잭션과 SQL 명령 분류에 관한 물음에 답하시오. ① 관련 작업을 전부 수행하거나 전혀 수행하지 않은 것처럼 처리하는 특성 ② 동시에 실행되는 트랜잭션 사이의 상호 영향을 제어하는 특성 ③ 성공적으로 확정한 결과가 유지되는 특성 ④ GRANT·REVOKE처럼 권한을 부여·회수하는 명령의 분류 이름을 쓰시오.",
      blanks: [
        { kind: "text", label: "①", accept: ["원자성", "Atomicity"] },
        { kind: "text", label: "②", accept: ["격리성", "고립성", "독립성", "Isolation"] },
        { kind: "text", label: "③", accept: ["지속성", "영속성", "Durability"] },
        { kind: "text", label: "④", accept: ["DCL", "데이터 제어어", "데이터 제어 언어", "Data Control Language"] },
      ],
      explanation:
        "트랜잭션의 ACID 특성은 원자성(전부 또는 전무), 일관성(정의한 무결성 규칙 유지), 격리성(동시 트랜잭션의 상호 영향 제어), 지속성(확정한 결과의 유지)이다. GRANT·REVOKE는 권한의 부여·회수를 다루는 DCL이고, BEGIN·COMMIT·ROLLBACK은 트랜잭션의 시작·확정·취소를 다루는 TCL로 구별한다.",
      basis: "원고 1-35 트랜잭션 특성 표(ACID), 현행 기준의 구분 표(DCL GRANT·REVOKE, TCL BEGIN·COMMIT·ROLLBACK)",
    },
    {
      id: "ip-28",
      area: "요구사항 확인",
      points: 2,
      prompt:
        "애자일 방식인 Scrum에 관한 설명이다. 빈칸에 들어갈 용어를 쓰시오. Scrum에서는 해야 할 일을 모아 둔 (①)의 항목을 반복 주기인 (②) 안에서 진행해, 점검·조정할 수 있는 가치 있는 결과물인 (③)으로 발전시킨다.",
      blanks: [
        { kind: "text", label: "①", accept: ["Product Backlog", "제품 백로그", "프로덕트 백로그", "백로그", "Backlog"] },
        { kind: "text", label: "②", accept: ["Sprint", "스프린트"] },
        { kind: "text", label: "③", accept: ["Increment", "증분", "인크리먼트"] },
      ],
      explanation:
        "Scrum은 Product Backlog의 일을 Sprint 안에서 가치 있는 Increment로 발전시키고 그 결과를 점검·조정한다. 애자일은 짧은 피드백·실행 가능한 결과·고객 협력과 변화 대응을 중시하지만 문서·설계·검증을 생략한다는 뜻은 아니다. Scrum은 애자일 방식의 하나이므로 모든 애자일 방식과 같은 이름으로 쓰지 않는다.",
      basis: "원고 1-38 애자일·Scrum(Product Backlog·Sprint·Increment), 1-49 애자일 행",
    },
    {
      id: "ip-29",
      area: "화면 설계",
      points: 2,
      prompt:
        "화면 설계에 관한 설명이다. 각 설명에 해당하는 용어를 쓰시오. ① 사용자가 시스템과 상호작용하는 화면·조작 요소 등의 인터페이스 ② 제품이나 서비스를 이용하면서 겪는 경험 전반 ③ 이미지와 짧은 설명으로 이용 상황·행동·결과를 장면별로 전달하는 설계 산출물 ④ 사용자의 느낌·이미지를 색·형태·배치 같은 설계 요소와 연결해 조사·분석하는 분야",
      blanks: [
        { kind: "text", label: "①", accept: ["UI", "사용자 인터페이스", "User Interface"] },
        { kind: "text", label: "②", accept: ["UX", "사용자 경험", "User Experience"] },
        { kind: "text", label: "③", accept: ["스토리보드", "Storyboard"] },
        { kind: "text", label: "④", accept: ["감성공학", "감성 공학", "Kansei Engineering"] },
      ],
      explanation:
        "UI는 화면·조작 요소 같은 상호작용 수단이고 UX는 이용 경험 전반이라서, 보기 좋은 화면만으로 원하는 일을 쉽고 정확하게 끝내는 경험까지 보장하지는 않는다. 스토리보드는 장면마다 사용자 목표·상황·행동·결과와 다음 장면 연결을 짧게 담는다. 감성공학은 대상 이용자의 느낌을 나타내는 표현과 설계 요소, 자료 수집·분석 조건을 연결하며 한 사람의 선호를 모든 이용자의 효과로 일반화하지 않는다.",
      basis: "원고 1-9 UI·UX 정의, 1-39 스토리보드·감성공학 표",
    },
    {
      id: "ip-30",
      area: "인터페이스 구현",
      points: 2,
      prompt:
        "시스템 연계 인터페이스에 관한 물음에 답하시오. JSON Schema에서 properties는 필드별 형식 조건만 기술한다. ① 특정 필드가 반드시 있어야 함을 지정하는 키워드와 ② 정의하지 않은 추가 필드의 허용 여부를 지정하는 키워드를 쓰시오. ③ HTTP API의 경로·입력·응답 등을 도구가 이해할 수 있게 기술하는 명세 형식의 이름을 쓰시오. ④ 시스템 사이 또는 요청 처리 흐름을 중개하는 소프트웨어를 무엇이라 하는지 쓰시오.",
      blanks: [
        { kind: "text", label: "①", accept: ["required"] },
        { kind: "text", label: "②", accept: ["additionalProperties"] },
        { kind: "text", label: "③", accept: ["OpenAPI", "OpenAPI Specification", "OAS"] },
        { kind: "text", label: "④", accept: ["미들웨어", "Middleware"] },
      ],
      explanation:
        "JSON Schema의 properties만으로는 필수 존재나 추가 필드 금지가 정해지지 않으므로 required와 additionalProperties 같은 조건을 따로 확인한다. OpenAPI는 HTTP API를 도구가 이해할 수 있게 기술하지만, 명세를 만든 것과 실제 동작이 명세와 일치하는지 검증하는 것은 별도다. 미들웨어는 시스템 사이나 요청 처리 흐름을 중개하며, HTTP 요청 파이프라인에서는 순서가 결과에 영향을 주고 메시지 큐 방식은 전달·중복·순서·복구 조건을 따로 설계해야 한다.",
      basis: "원고 1-40 인터페이스 명세 표(데이터 계약·OpenAPI·미들웨어), JSON Schema properties·required·additionalProperties 구별",
    },
    {
      id: "ip-31",
      area: "소프트웨어 개발 보안 구축",
      points: 2,
      prompt:
        "암호 기능에 관한 물음에 답하시오. ① AES 계열이 처리하는 블록 길이를 비트 단위로 쓰시오. ② AES-256의 256이 나타내는 것을 쓰시오. ③ 비밀키와 해시를 이용해 만드는 메시지 인증 코드의 이름을 쓰시오. ④ 전자서명에서 서명을 검증할 때 사용하는 키를 쓰시오.",
      blanks: [
        { kind: "number", label: "① 블록 길이", answer: 128, abs: 0, unit: "비트" },
        { kind: "text", label: "②", accept: ["키 길이", "키의 길이", "키 길이 256비트", "Key Length", "키 크기"] },
        { kind: "text", label: "③", accept: ["HMAC", "Hash-based Message Authentication Code", "해시 기반 메시지 인증 코드"] },
        { kind: "text", label: "④", accept: ["공개키", "공개 키", "서명자의 공개키", "Public Key"] },
      ],
      explanation:
        "AES 계열은 모두 128비트 블록을 처리하고 키 길이는 128·192·256비트다. 따라서 AES-256의 256은 블록 길이가 아니라 키 길이다. HMAC은 비밀키와 해시로 만드는 메시지 인증 코드로, 기밀성을 주는 암호화나 공개 검증이 가능한 전자서명과는 다르다. 전자서명은 개인키로 서명하고 공개키로 검증하며, 서명자 신원과 공개키의 신뢰도 함께 확인한다.",
      basis: "원고 1-52 암호 기능 표(AES 128비트 블록·키 128/192/256, HMAC, 전자서명 개인키 서명·공개키 검증), NIST FIPS197 언급",
    },
    {
      id: "ip-32",
      area: "소프트웨어 개발 보안 구축",
      points: 2,
      prompt:
        "안전한 개발에 관한 물음에 답하시오. ① 요청한 사용자가 누구인지 확인하는 절차를 쓰시오. ② 확인된 사용자에게 어떤 자원·행위가 허용되는지 확인하는 절차를 쓰시오. ③ 로그인처럼 권한이 바뀌는 시점과 로그아웃 시 세션 식별자를 어떻게 관리해야 하는지 서술하시오.",
      blanks: [
        { kind: "text", label: "①", accept: ["인증", "사용자 인증", "Authentication"] },
        { kind: "text", label: "②", accept: ["인가", "권한 확인", "권한 부여", "접근 제어", "접근제어", "Authorization"] },
        {
          kind: "self",
          label: "③ 세션 식별자 관리",
          model:
            "로그인 같은 권한 변화 시 세션 식별자를 새로 발급(갱신)하고 이전 식별자가 계속 유효하지 않게 한다. 로그아웃하면 서버에서도 세션을 무효화하고, 유휴 만료와 절대 만료를 위험과 사용 맥락에 맞게 정한다.",
        },
      ],
      explanation:
        "인증은 누구인지 확인하는 것이고 권한 확인(인가)은 어떤 자원·행위가 허용되는지 확인하는 것으로, 서로 대신하지 않는다. 입력 검증이나 암호화된 연결도 업무상 권한을 자동으로 부여하지 않는다. 세션 식별자는 로그인 같은 권한 변화 시 갱신해 이전 값이 계속 쓰이지 않게 하고, 로그아웃 때 서버에서도 무효화한다. 모든 서비스에 같은 시간 제한을 고정 적용하지 않고 위험과 맥락에 맞춰 정한다.",
      basis: "원고 1-51 보안 설계 표(인증·권한, 세션: 권한 변화 시 식별자 갱신·로그아웃·서버 무효화, 유휴·절대 만료)",
    },
    {
      id: "ip-33",
      area: "제품소프트웨어 패키징",
      points: 2,
      prompt:
        "배포 이후 관찰과 제품 품질에 관한 물음에 답하시오. OpenTelemetry 같은 관찰 도구가 다루는 신호 중 ① 발생한 사건을 기록한 것, ② 실행 중의 측정값, ③ 요청이 여러 구성요소를 지나는 경로를 각각 무엇이라 하는지 쓰시오. ④ ISO/IEC 25010:2023 제품 품질 모델의 특성 수를 쓰시오.",
      blanks: [
        { kind: "text", label: "①", accept: ["로그", "Log", "Logs"] },
        { kind: "text", label: "②", accept: ["메트릭", "메트릭스", "지표", "Metric", "Metrics"] },
        { kind: "text", label: "③", accept: ["트레이스", "추적", "Trace", "Traces", "분산 추적"] },
        { kind: "number", label: "④ 특성 수", answer: 9, abs: 0, unit: "개" },
      ],
      explanation:
        "로그는 사건, 메트릭은 실행 중의 측정값, 트레이스는 요청이 구성요소를 지나는 경로를 살펴보는 수단이며 식별자로 연결하면 원인 분석에 도움이 된다. 수집했다는 사실만으로 문제가 해결된 것은 아니다. ISO/IEC 25010:2023 제품 품질 모델은 9개 특성이고 철회된 2011판은 8개 특성이다. 2023판은 usability·portability 대신 interaction capability·flexibility를 두고 safety를 추가했으므로 판을 밝혀 구별한다.",
      basis: "원고 1-42 관찰 도구(OpenTelemetry metrics·logs·traces), ISO/IEC 25010 2011판 8특성·2023판 9특성 구별",
    },
    {
      id: "ip-34",
      area: "응용 SW 기초 기술 활용",
      points: 2,
      prompt:
        "운영체제에 관한 설명이다. 각 설명에 해당하는 용어를 쓰시오. ① 가상 주소 공간과 물리 메모리를 고정 크기 단위(페이지·프레임)로 나누어 관리하는 방식 ② 가변 크기의 논리 영역으로 나누어 관리하는 방식 ③ 가상 페이지와 물리 프레임 사이의 변환 정보를 관리하는 표 ④ 실행 중인 작업에서 CPU를 회수해 다른 작업에 줄 수 있는 스케줄링 방식",
      blanks: [
        { kind: "text", label: "①", accept: ["페이징", "Paging", "페이징 기법"] },
        { kind: "text", label: "②", accept: ["세그멘테이션", "세그먼테이션", "Segmentation", "세그멘테이션 기법"] },
        { kind: "text", label: "③", accept: ["페이지 테이블", "페이지테이블", "Page Table"] },
        { kind: "text", label: "④", accept: ["선점", "선점형", "선점 방식", "선점 스케줄링", "Preemptive"] },
      ],
      explanation:
        "페이징은 고정 크기의 페이지·프레임을, 세그멘테이션은 가변 크기의 논리 영역을 쓴다. 페이지 테이블이 가상 페이지와 물리 프레임의 변환 정보를 관리하므로 가상 페이지와 물리 프레임의 번호·위치가 항상 같지는 않다. 선점 방식은 실행 중인 작업에서 CPU를 회수할 수 있고, 비선점 방식은 현재 작업이 끝나거나 스스로 양보하는 등의 조건을 따른다. Round Robin은 시간 조각을 주고 실행 대상을 순환한다.",
      basis: "원고 1-48 메모리 관리 표(페이지·프레임·페이지 테이블, 세그멘테이션과 페이징 구별), 선점·비선점 설명",
    },
    {
      id: "ip-35",
      area: "서버프로그램 구현",
      points: 2,
      prompt:
        "설계 모델에 관한 물음에 답하시오. ① 상태를 제공하는 객체에 관찰자를 등록해 두고 값이 바뀌면 등록된 관찰자에게 알림을 보내는 디자인패턴의 이름을 쓰시오. ② 다음 UML 다이어그램 중 구조 관점에 속하는 것을 모두 고르시오.",
      blanks: [
        { kind: "text", label: "① 디자인패턴", accept: ["Observer", "옵저버", "Observer 패턴", "옵저버 패턴", "관찰자 패턴"] },
        {
          kind: "choice",
          label: "② 구조 관점 다이어그램 (모두 고르기)",
          options: ["클래스 다이어그램", "활동 다이어그램", "컴포넌트 다이어그램", "시퀀스 다이어그램", "배치 다이어그램", "상태 다이어그램"],
          answer: [0, 2, 4],
          multi: true,
        },
      ],
      explanation:
        "Observer 패턴에서는 발행자(상태 제공자)가 등록된 관찰자에게 값을 알리며, 발행자는 관찰자의 내부 처리 내용을 몰라도 된다. 등록 해제·중복 등록·예외 전파·동시성은 실제 요구에 맞춰 추가 설계한다. UML에서 클래스·컴포넌트·배치 다이어그램은 구조 관점, 활동·상태 다이어그램은 동작 관점이며 시퀀스 다이어그램은 상호작용을 표현하는 동작 다이어그램이다.",
      basis: "원고 1-5 설계 모델(UML 구조·동작 관점 분류, Observer 정의와 관찰자 알림 예)",
    },
    {
      id: "ip-36",
      area: "애플리케이션 테스트 관리",
      points: 2,
      prompt:
        "테스트 관리에 관한 물음에 답하시오. ① 실행 가능한 문장이 16개인 프로그램에서 시험으로 12개 문장을 실행했다면 문장 커버리지는 몇 %인지 쓰시오. ② 결함을 수정한 뒤 다른 기존 동작이 깨지지 않았는지 다시 확인하는 테스트를 쓰시오. ③ 결함 관리에서 영향의 크기를 나타내는 심각도와 구별하여, 수정할 순서를 정하는 기준을 쓰시오.",
      blanks: [
        { kind: "number", label: "① 문장 커버리지", answer: 75, abs: 0, unit: "%" },
        { kind: "text", label: "②", accept: ["회귀 테스트", "회귀테스트", "회귀 시험", "회귀 확인", "회귀 검사", "Regression Test", "Regression Testing"] },
        { kind: "text", label: "③", accept: ["우선순위", "우선 순위", "Priority"] },
      ],
      showWork: true,
      explanation:
        "문장 커버리지는 실행한 실행 가능 문장 수 ÷ 전체 실행 가능 문장 수이므로 12 ÷ 16 × 100 = 75%다. 커버리지 100%라도 결함이 전혀 없다는 증명은 아니다. 수정 확인은 원래 문제가 해결됐는지, 회귀 테스트(회귀 확인)는 다른 기존 동작이 깨지지 않았는지 살핀다. 결함 관리에서 심각도는 영향의 크기, 우선순위는 수정 순서를 정하는 기준으로 서로 다르다.",
      basis: "원고 1-8 문장 커버리지 계산식(4/5=80% 예), 수정 확인·회귀 확인, 결함 관리 심각도·우선순위 구별",
    },
  ],
};
