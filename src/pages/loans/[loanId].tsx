import { useRouter } from 'next/router';
import Link from 'next/link';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { type LoanTypeSpecificInfo, type LoanTypeType as LoanType } from '../../api';
import { useToastStore } from '../../stores';
import {
  loanListQueryOptions,
  loanDetailQueryOptions,
  loanTypeInfoQueryOptions,
  useEarlyRepayment,
  useRefreshCreditScore,
} from '../../queries';
import {
  Layout,
  Card,
  Button,
  LoadingSpinner,
  ErrorMessage,
} from '../../components';

const LOAN_TYPE_LABEL: Record<LoanType, string> = {
  LOAN_TYPE_UNSPECIFIED: '미지정',
  LOAN_TYPE_CREDIT_LOAN: '신용대출',
  LOAN_TYPE_MORTGAGE: '주택담보대출',
  LOAN_TYPE_JEONSE: '전세대출',
  LOAN_TYPE_AUTO: '자동차대출',
  LOAN_TYPE_STUDENT: '학자금대출',
};

function LoanTypeInfoCard({ typeInfo }: { typeInfo: LoanTypeSpecificInfo }) {
  switch (typeInfo.loanType) {
    case 'LOAN_TYPE_CREDIT_LOAN':
      return (
        <Card title="신용대출 정보">
          <dl className="divide-y divide-gray-100">
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">신용등급</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.creditGrade}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">신용점수</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.creditScore}
              </dd>
            </div>
          </dl>
        </Card>
      );

    case 'LOAN_TYPE_MORTGAGE':
      return (
        <Card title="주택담보대출 정보">
          <dl className="divide-y divide-gray-100">
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">담보물 주소</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.propertyAddress}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">담보가치</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.propertyValue.toLocaleString()}원
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">LTV</dt>
              <dd className="font-medium text-blue-600">{typeInfo.ltv}%</dd>
            </div>
          </dl>
        </Card>
      );

    case 'LOAN_TYPE_JEONSE':
      return (
        <Card title="전세대출 정보">
          <dl className="divide-y divide-gray-100">
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">전세 만료일</dt>
              <dd className="font-medium text-red-600">
                {typeInfo.leaseEndDate}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">임대인</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.landlordName}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">보증금</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.deposit.toLocaleString()}원
              </dd>
            </div>
          </dl>
        </Card>
      );

    case 'LOAN_TYPE_AUTO':
      return (
        <Card title="자동차대출 정보">
          <dl className="divide-y divide-gray-100">
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">차량 모델</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.vehicleModel}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">차량번호</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.vehicleNumber}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">차량가치</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.vehicleValue.toLocaleString()}원
              </dd>
            </div>
          </dl>
        </Card>
      );

    case 'LOAN_TYPE_STUDENT':
      return (
        <Card title="학자금대출 정보">
          <dl className="divide-y divide-gray-100">
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">학교명</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.schoolName}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">재학 상태</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.enrollmentStatus}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">졸업 예정일</dt>
              <dd className="font-medium text-gray-900">
                {typeInfo.graduationDate}
              </dd>
            </div>
          </dl>
        </Card>
      );

    default: {
      const _exhaustiveCheck: never = typeInfo;
      void _exhaustiveCheck;
      return null;
    }
  }
}

export default function LoanDetailPage() {
  const router = useRouter();
  const loanId = router.query.loanId as string;
  const [repaymentAmount, setRepaymentAmount] = useState<string>('');

  const { data, isLoading, error } = useQuery(loanDetailQueryOptions(loanId ?? ''));
  const { data: otherLoansData } = useQuery(loanListQueryOptions());
  const { data: typeInfoData } = useQuery(loanTypeInfoQueryOptions(loanId ?? ''));

  const earlyRepaymentMutation = useEarlyRepayment(loanId);
  const refreshCreditScoreMutation = useRefreshCreditScore();

  const addToast = useToastStore((state) => state.addToast);

  const handleEarlyRepayment = async () => {
    const amount = parseInt(repaymentAmount, 10);
    if (isNaN(amount) || amount <= 0) {
      addToast('올바른 금액을 입력하세요', 'error');
      return;
    }

    try {
      await earlyRepaymentMutation.mutateAsync(amount);
      await refreshCreditScoreMutation.mutateAsync();
      setRepaymentAmount('');
      addToast('조기상환 신청이 완료되었습니다. 신용점수가 갱신되었습니다.', 'success');
    } catch {
      addToast('조기상환 신청에 실패했습니다.', 'error');
    }
  };

  const isRepaying =
    earlyRepaymentMutation.isPending || refreshCreditScoreMutation.isPending;

  if (isLoading) {
    return (
      <Layout>
        <div className="flex min-h-[50vh] items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <ErrorMessage message={(error as Error).message} />
      </Layout>
    );
  }

  const loan = data?.loan;
  if (!loan) {
    return (
      <Layout>
        <ErrorMessage message="대출 정보를 찾을 수 없습니다." />
      </Layout>
    );
  }

  const otherLoans =
    otherLoansData?.loans?.filter((l) => l.id !== loanId) ?? [];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <Link
            href="/"
            className="mb-4 inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-900"
          >
            <svg
              className="mr-1 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            목록으로 돌아가기
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              {loan.loanDisplayName}
            </h1>
            <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              {LOAN_TYPE_LABEL[loan.loanType as LoanType] ?? loan.loanType}
            </span>
          </div>
          <p className="mt-1 text-gray-500">
            {loan.company?.name ?? '정보 없음'}
          </p>
        </div>

        <Card title="대출 상세 정보">
          <dl className="divide-y divide-gray-100">
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">대출 상품명</dt>
              <dd className="font-medium text-gray-900">
                {loan.loanDisplayName}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">대출 기관</dt>
              <dd className="font-medium text-gray-900">
                {loan.company?.name ?? '정보 없음'}
              </dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="text-gray-500">남은 금액</dt>
              <dd className="text-lg font-bold text-blue-600">
                {loan.remainingAmount.toLocaleString()}원
              </dd>
            </div>
          </dl>
        </Card>

        {typeInfoData?.info && (
          <LoanTypeInfoCard typeInfo={typeInfoData.info} />
        )}

        <Card title="조기상환 신청">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="repaymentAmount"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                상환 금액
              </label>
              <input
                id="repaymentAmount"
                type="number"
                value={repaymentAmount}
                onChange={(e) => setRepaymentAmount(e.target.value)}
                placeholder="상환할 금액을 입력하세요"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500"
                max={loan.remainingAmount}
              />
              <p className="mt-1 text-xs text-gray-500">
                최대 상환 가능 금액: {loan.remainingAmount.toLocaleString()}원
              </p>
            </div>
            <Button
              onClick={handleEarlyRepayment}
              disabled={isRepaying || !repaymentAmount}
              className="w-full"
            >
              {isRepaying ? '처리 중...' : '조기상환 신청'}
            </Button>
            <p className="text-xs text-gray-400">
              * 조기상환 완료 시 신용점수가 자동으로 갱신됩니다.
            </p>
          </div>
        </Card>

        {otherLoans.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900">다른 대출</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {otherLoans.map((otherLoan) => (
                <Link
                  key={otherLoan.id}
                  href={`/loans/${otherLoan.id}`}
                  className="group block"
                >
                  <Card className="h-full transition-colors hover:shadow-sm group-hover:border-blue-300">
                    <h3 className="font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                      {otherLoan.loanDisplayName}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {otherLoan.remainingAmount.toLocaleString()}원
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
