import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { loanListQueryOptions } from '../queries';
import { Layout, Card, LoadingSpinner, ErrorMessage } from '../components';

export default function HomePage() {
  const { data, isLoading, error } = useQuery(loanListQueryOptions());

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
        <ErrorMessage message={(error as Error).message} variant="inline" />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">내 대출 목록</h1>
          <p className="mt-1 text-sm text-gray-500">
            보유하고 있는 대출 내역을 확인하세요.
          </p>
        </div>

        <div className="space-y-4">
          {data?.loans?.map((loan) => (
            <Link
              key={loan.id}
              href={`/loans/${loan.id}`}
              className="group block"
            >
              <Card className="cursor-pointer transition-shadow group-hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                      {loan.loanDisplayName}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {loan.company?.name ?? '회사 정보 없음'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900">
                      {loan.remainingAmount.toLocaleString()}원
                    </p>
                    <p className="mt-1 text-xs text-gray-400">남은 금액</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
          {(!data?.loans || data.loans.length === 0) && (
            <div className="rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 py-12 text-center">
              <p className="text-gray-500">보유한 대출이 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
