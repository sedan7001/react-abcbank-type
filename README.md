# 금융 상품 대출 서비스 💰

이 프로젝트는 **과거 엔터프라이즈 제품에서 직접 겪은 트러블 슈팅 사례를 금융권 프론트엔드 개발 프로젝트로 재구성**한 작업물입니다.

## 프로젝트 실행 방법 🧑🏻‍💻

### CLI

```sh
yarn install
yarn dev

# http://localhost:3000 에서 확인 가능합니다.

```

### Script

| 명령어 | 설명 |
| --- | --- |
| `yarn dev` | 개발 서버를 실행해요 (MSW 활성화). |
| `yarn build` | 프로덕션 빌드를 생성해요. |
| `yarn type-check` | TypeScript 타입 검사를 실행해요. |
| `yarn lint` | ESLint를 활용하여 코드컨벤션을 확인해요. |
| `yarn test:e2e` | Playwright E2E 테스트를 실행해요. |

### E2E 테스트 상세

* **기본 실행**: `yarn test:e2e`
* **UI 모드로 실행**: `npx playwright test --ui` (테스트 과정을 시각적으로 확인하며 디버깅할 수 있습니다.)

## 기술 스택 🛠️

* **Core**: Next.js 15, TypeScript 5, React 19
* **상태관리**: Zustand 5, TanStack Query v5 (React Query)
* **스타일링**: Tailwind CSS 4
* **Mocking**: MSW (Mock Service Worker) 2
* **에러 처리**: react-error-boundary
* **테스트**: Playwright
* **HTTP 클라이언트**: Axios

## 프로젝트 구조 📁

```
src/
├── api/                          # API 클라이언트 및 타입 정의
│   ├── common/                   # 공통 (axios 인스턴스, 공용 타입)
│   ├── loan/                     # 대출 API 클라이언트 + Discriminated Union 타입
│   └── index.ts
├── queries/                      # React Query 설정 (Key/Options Factory)
│   ├── queryKeys.ts
│   ├── loanQueries.ts
│   └── loanMutations.ts
├── stores/                       # Zustand 전역 상태
│   └── toastStore.ts
├── ui/                           # 공용 UI 컴포넌트 (Design System)
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── ErrorBoundaryFallback.tsx
│   └── ToastContainer.tsx
├── components/                   # 앱 전용 비즈니스 컴포넌트
│   └── Layout.tsx
├── mocks/                        # MSW Mock 데이터 및 핸들러
│   ├── handlers.ts
│   └── factories.ts
├── pages/                        # Next.js Pages Router
│   ├── index.tsx                 # 대출 목록 페이지
│   └── loans/[loanId].tsx        # 대출 상세 페이지
└── styles/                       # 전역 스타일 및 테마 설정

```

## 주요 기능 ✨

### 1. 대출 유형별 맞춤 정보 렌더링

* 신용대출, 주택담보대출, 전세대출 등 각 상품 특성에 맞는 전용 필드(담보주소 등) 노출
* **Discriminated Union** 패턴을 활용한 타입 안전한 데이터 바인딩

### 2. 컴파일 타임 에러 검출 및 타입 방어

* TypeScript 5의 기능을 활용하여 런타임 버그 발생 전 컴파일 단계에서 오류 차단
* 불필요한 타입 단언(`as`, `!`)을 제거하고 객체 속성에 안전하게 접근

### 3. Falsy 이슈 해결 및 안전한 분기

* Truthy/Falsy 판단이 아닌 명시적 `loanType` 기반의 `switch` 문 처리
* 빈 문자열(`""`)이나 `0`이 데이터 누락으로 오인되지 않도록 로직 정교화

### 4. 확장성을 고려한 Exhaustive Check

* `never` 타입을 활용한 전수 검사로 신규 대출 상품 추가 시 처리 누락 방지
* 처리되지 않은 유형 추가 시 빌드 타임 에러 발생 유도

### 5. 고도화된 서버 상태 관리

* **Query Key Factory**: 계층적 캐시 제어를 위한 키 관리 전략
* **Query Options Factory**: 타입 안전한 쿼리 옵션 재사용
* **Mutation Hooks**: 비즈니스 로직별 성공 시 자동 무효화(Invalidation) 적용

### 6. 전역 에러 및 알림 시스템

* **ErrorBoundary**: 선언적 에러 캐치 및 복구 UI 제공
* **Zustand Toast**: 비침습적 알림 시스템으로 `alert()` 대체

## 프로젝트를 진행하며 고민한 부분 🤔

### 기반 타입의 불안정성이 야기하는 문제 해결

* 모든 상품의 필드가 `Optional`로 합쳐진 거대 타입을 지양하고, 상품별 필수 속성을 인터페이스로 엄격히 분리하여 가독성과 안전성을 확보했습니다.

### 신규 기능 확장에 대응하는 구조적 견고함 확보

* 금융 서비스 특성상 빈번한 상품 추가에 대비하여 **Exhaustive Check** 패턴을 도입, 개발자가 누락된 뷰 업데이트를 강제로 확인하게 설계했습니다.

### 테스트 신뢰성 향상을 위한 환경 개선

* MSW를 활용하여 API 지연 시뮬레이션 및 `loanId` 기반 분기 데이터를 구성함으로써 실제 서버 환경과 유사한 테스트 신뢰도를 구축했습니다.

## 개발 상세 내용 📖

1. **레거시 분석**: 과거 엔터프라이즈 제품의 타입 설계 결함 및 런타임 오류 원인 파악
2. **타입 시스템 설계**: 식별 가능한 유니온 기반의 대출 상품 도메인 모델링
3. **인프라 구축**: Next.js 15 및 Tailwind CSS 4 기반의 모던 프론트엔드 환경 설정
4. **Mock API 설계**: MSW 2.0을 이용한 정교한 대출 상품 Mock 데이터 팩토리 구현
5. **비즈니스 로직 구현**: React Query를 활용한 효율적인 데이터 페칭 및 캐싱 전략 수립
6. **안정성 강화**: 전역 에러 핸들러 및 런타임 방어 코드 적용
7. **품질 검증**: Playwright를 이용한 핵심 예약/조회 플로우 E2E 테스트 자동화 완료