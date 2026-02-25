# 금융 상품 대출 서비스

이 프로젝트는 **과거 엔터프라이즈 제품에서 직접 겪은 트러블 슈팅 사례를 금융권 프론트엔드 개발 프로젝트로 재구성**한 작업물입니다.

## 프로젝트 실행 방법

```sh
yarn install
yarn dev

# http://localhost:3000 에서 확인 가능합니다.
```

### 주요 스크립트

| 명령어 | 설명 |
|--------|------|
| `yarn dev` | 개발 서버 실행 (MSW 활성화, 포트 3000) |
| `yarn build` | 프로덕션 빌드 |
| `yarn start` | 프로덕션 서버 실행 |
| `yarn type-check` | TypeScript 타입 검사 |
| `yarn lint` | ESLint 실행 |
| `yarn format` | Prettier 코드 포맷팅 |

## 기술 스택

| 분류 | 기술 |
|------|------|
| **Framework** | Next.js 15 |
| **Language** | TypeScript 5 |
| **UI** | React 19, Tailwind CSS 4 |
| **서버 상태 관리** | TanStack React Query 5 |
| **클라이언트 상태 관리** | Zustand 5 |
| **HTTP** | Axios |
| **에러 처리** | react-error-boundary |
| **Mock** | MSW (Mock Service Worker) 2 |
| **Lint/Format** | ESLint, Prettier |
| **패키지 매니저** | Yarn 4 (PnP) |

## 프로젝트 구조

```
src/
├── api/                          # API 클라이언트 및 타입 정의
│   ├── common/                   #   공통 (axios 인스턴스, 공용 타입)
│   ├── loan/                     #   대출 API 클라이언트 + Discriminated Union 타입
│   ├── creditscore/              #   신용점수 API 클라이언트
│   ├── user/                     #   사용자 API 클라이언트
│   ├── bankaccount/              #   계좌 API 클라이언트
│   ├── insurance/                #   보험 API 클라이언트
│   └── index.ts                  #   통합 export
├── queries/                      # React Query 설정
│   ├── queryKeys.ts              #   Query Key Factory
│   ├── loanQueries.ts            #   Query Options Factory
│   ├── loanMutations.ts          #   Mutation Hooks (조기상환, 신용점수 갱신)
│   └── index.ts
├── stores/                       # Zustand 전역 상태
│   ├── toastStore.ts             #   토스트 알림 상태 관리
│   └── index.ts
├── ui/                           # 공용 UI 컴포넌트
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── ErrorBoundaryFallback.tsx  #   ErrorBoundary 폴백 UI
│   ├── ErrorMessage.tsx
│   ├── Layout.tsx
│   ├── LoadingSpinner.tsx
│   ├── NavLink.tsx
│   ├── ToastContainer.tsx        #   Zustand 기반 토스트 UI
│   └── index.ts
├── components/                   # 앱 전용 컴포넌트
│   ├── Layout.tsx                #   네비게이션이 설정된 레이아웃
│   └── index.ts
├── mocks/                        # MSW Mock 데이터
│   ├── handlers.ts               #   API 핸들러 (지연 시뮬레이션 포함)
│   ├── factories.ts              #   Mock 데이터 팩토리
│   ├── browser.ts                #   브라우저 worker 설정
│   ├── server.ts                 #   서버사이드 설정
│   └── index.ts                  #   초기화 함수
├── pages/                        # Next.js Pages Router
│   ├── _app.tsx                  #   앱 진입점 (QueryClient, ErrorBoundary, MSW, Toast)
│   ├── index.tsx                 #   대출 목록 페이지
│   └── loans/[loanId].tsx        #   대출 상세 페이지
└── styles/
    ├── theme.css                 #   디자인 토큰 (색상 변수)
    └── globals.css               #   전역 스타일 (Tailwind 설정)
public/
├── logos/                        # 기관 로고 SVG
└── mockServiceWorker.js          # MSW Service Worker
```

## 기존 레거시 시스템의 주요 결함 (과거 사례)

### 1. 전역 선택적 필드(Optional Fields) 정의의 위험성
- **타입 안전성 상실**: 모든 필드가 `?`(Optional)로 선언되어, 특정 맥락에서 필수 데이터가 누락되어도 컴파일러가 감지하지 못했습니다.
- **런타임 잠재 에러 증가**: 존재하지 않는 필드에 접근해도 정적 분석 단계에서 경고가 없어, 실행 시점에 `undefined` · `null` 참조 오류가 빈번했습니다.
- **낮은 개발 생산성**: IDE 자동 완성 시 무관한 수많은 필드가 함께 노출되어, 개발자가 매번 데이터 유효성을 수동으로 확인해야 했습니다.

### 2. 값의 유무에 의존한 암시적 상태 판별
- **불안정한 분기 로직**: 명확한 식별자(type, status 등) 대신 특정 필드의 존재 여부(Truthy/Falsy)만으로 렌더링 방향을 결정했습니다.
- **논리적 결함 노출**: `0`이나 빈 문자열(`""`)처럼 비즈니스상 유효한 값이 '데이터 없음'으로 오인되어 의도치 않은 로직이 실행되는 오류가 있었습니다.
- **확장성 및 유지보수성 저하**: 새로운 유형이 추가될 때마다 복잡한 조건문을 수정해야 했고, 이 과정에서 예측하기 어려운 사이드 이펙트가 발생하곤 했습니다.

## 주요 기능 및 개선 사항

### 1. 대출 유형별 맞춤 정보 렌더링
- 신용대출, 주택담보대출, 전세대출, 자동차대출, 학자금대출 등 다양한 대출 상품에 맞는 고유 정보 표시

### 2. 컴파일 타임 에러 검출 및 타입 방어
- TypeScript의 **식별가능한 유니온** 패턴을 적용하여, **런타임 버그**가 발생하기 전에 **컴파일 타임**에 오류를 미리 잡을 수 있도록 했습니다.
- `??` 및 불필요한 **타입 단언**(`as`, `!`)에 의존하지 않고 각 객체 필드에 안전하게 접근합니다.

### 3. Falsy 이슈 해결 및 안전한 분기 처리
- 필드의 존재 여부(Truthy/Falsy)가 아닌 구체적인 `loanType` 속성에 따른 `switch` 문 렌더링 도입
- `creditGrade`가 `""`일 때 등 Falsy 값으로 인해 잘못된 화면으로 빠지는 **런타임 버그**를 해결했습니다.

### 4. 확장성을 고려한 Exhaustive Check
- `switch`의 `default` 분기에 `never` 타입 검사를 도입하여 **새로운 대출 유형이 추가 될때** 처리 누락을 막고 컴파일 에러를 유발하도록 설계했습니다.
- 컴파일 검증과 함께 예상치 못한 런타임 오류 시 화면 깨짐을 방지하는 방어 코드 추가 (`void _exhaustiveCheck; return null;`)

### 5. React Query 심화 적용
- **Query Key Factory** 패턴으로 쿼리 키를 중앙 관리하여 캐시 무효화 시 계층적 제어 가능
- **Query Options Factory**로 타입 안전한 쿼리 옵션을 재사용 가능하게 분리
- **Custom Mutation Hooks**에서 `onSuccess` 콜백으로 관련 쿼리 자동 무효화
- **QueryErrorResetBoundary**와 ErrorBoundary 연동으로 에러 복구 시 실패한 쿼리 자동 리셋
- QueryClient 기본 옵션 설정 (`staleTime`, `gcTime`, `retry`, `refetchOnWindowFocus`)

### 6. 전역 에러 처리 및 토스트 알림
- **react-error-boundary**로 예상치 못한 렌더링 에러를 전역에서 캐치하고 복구 UI 제공
- **Zustand** 기반 토스트 스토어로 `alert()` 대신 비침습적 알림 UI 적용 (3초 자동 제거)

## 프로젝트를 진행하며 고민한 부분

### 기반 타입의 불안정성이 야기하는 문제 해결
- 모든 상품의 고유 필드가 하나의 타입에 `Optional`로 합쳐져 있던 형태는 **유지보수 관점**에서 잘못된 필드 접근을 막아주지 못하는 큰 문제를 야기했습니다. 이를 각 상품별 필수 속성 인터페이스와 리터럴 유니온으로 엄격하게 분리하여 코드의 가독성과 안전성을 끌어올렸습니다.

## 신규 기능 확장에 대응하는 구조적 견고함 확보
- 빈번한 기능 패치와 상품 확장에 대비하여 새로운 유형 추가 시 기존 뷰가 깨지거나 잘못된 정보가 노출되지 않도록 Exhaustive Check(전수 검사) 패턴을 도입했으며, 이를 통해 개발자가 누락된 로직이나 뷰 업데이트를 컴파일 단계에서 강제로 확인하고 수정하게끔 설계하여 시스템의 안정성을 확보했습니다.

### 테스트 신뢰성 향상을 위한 Mock 데이터 환경 개선
- Mock 환경에서의 일률적인 데이터를 `loanId` 식별자 기반으로 분기하여 테스트 신뢰성을 높였습니다.
