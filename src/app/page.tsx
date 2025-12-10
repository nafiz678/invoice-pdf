import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen">
      <Button asChild>
        <Link href={"/dashboard/panel"}>Dashboard</Link>
      </Button>{" "}
    </div>
  );
}
