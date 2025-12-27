import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const Page = () => {
  return (
    <div className="p-4">
      <Card className="w-80 p-4">
        <div className="space-y-2">
          <p className="text-pink-500 text-sm font-medium uppercase">high</p>
          <h3 className="text-lg font-semibold">UI Design Implementation</h3>
          <p className="text-gray-600">Create content for Mindlax Mobil...</p>
          
          <div className="flex items-center gap-2 pt-2">
            <Badge variant="secondary">
              Gigi
            </Badge>
            <Image 
              width={32} 
              height={32}
              className="rounded-full"
              src="/Image/dog.jpg"
              alt="Pic dog"
            />
          </div>
        </div>
      </Card>


    </div>
   
  );
};

export default Page;