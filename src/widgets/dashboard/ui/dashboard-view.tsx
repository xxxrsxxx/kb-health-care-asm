import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

interface DashboardStats {
  numOfTask: number;
  numOfRestTask: number;
  numOfDoneTask: number;
}

interface DashboardViewProps {
  stats: DashboardStats;
}

export function DashboardView({ stats }: DashboardViewProps) {
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <Text as="h2" size="2xl" weight="bold" className="tracking-tight">
        대시보드
      </Text>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 할 일</CardTitle>
          </CardHeader>
          <CardContent>
            <Text size="2xl" weight="bold">
              {stats.numOfTask}
            </Text>
            <Text
              as="p"
              size="sm"
              className="text-xs text-[var(--color-disabled)]"
            >
              등록된 모든 작업의 수
            </Text>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">남은 할 일</CardTitle>
          </CardHeader>
          <CardContent>
            <Text size="2xl" weight="bold" color="primary">
              {stats.numOfRestTask}
            </Text>
            <Text
              as="p"
              size="sm"
              className="text-xs text-[var(--color-disabled)]"
            >
              완료되지 않은 작업의 수
            </Text>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">완료한 일</CardTitle>
          </CardHeader>
          <CardContent>
            <Text size="2xl" weight="bold" className="text-green-600">
              {stats.numOfDoneTask}
            </Text>
            <Text
              as="p"
              size="sm"
              className="text-xs text-[var(--color-disabled)]"
            >
              완료된 작업의 수
            </Text>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
