import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramValue = await params;
  return (
    <div>
      {`project detail id: ${paramValue.id}`}

      <Button>Click ME</Button> <br /><br />
      <Spinner> </Spinner> <br /><br />
      <div className="w-50 bg-blue-400 ">
        <Card> Add Card</Card>
        <Card> Add Card</Card>

      </div>
    </div>
  );
}
