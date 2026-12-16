import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { DummyData } from "@/lib/const-data";
import { dummyPosts } from "@/lib/utils";
import { dtToString } from "@/lib/fmt";
import { Badge } from "@/components/ui/badge";
// import { zenKakuGothicNew } from "@/utils/fonts";

export default async function Home() {
  const posts = await dummyPosts(1, 1);
  return (
    <>
      <div className="flex justify-between">
        {/* <div className={`HomeMainList max-w-180 flex flex-col items-stretch`}> */}
        <div className={`HomeMainList flex flex-col items-stretch`}>
          {posts
            .flatMap((post) => {
              return [
                <PostCard data={post} key={post._id} />,
                <Separator key={post._id + "-sep"} />,
              ];
            })
            .slice(0, posts.length * 2 - 1)}
        </div>
        {/* <nav className="hidden lg:flex lg:fixed w-40 min-w-40 h-full bg-gray-600 lg:ml-184">
          <div className="font-bold ">
            maybe this will be a navi tag, or just delete it.
          </div>
        </nav> */}
      </div>
    </>
  );
}

const PostCard = ({ data }: { data: DummyData }) => {
  return (
    <>
      <div className="pt-4 pb-8">
        <div className="mbs-1 line-clamp-2">
          <Link href={data.url} className="hover:underline font-bold text-xl">
            {data.title}
          </Link>
        </div>
        <div className="flex gap-4 items-center h-6">
          <div>{data.author}</div>
          <div className="text-sm text-center pt-0.5">{dtToString(data.post_date)}</div>
        </div>
        <div className="flex gap-2 pt-2">
          {data.keywords ? (
            data.keywords.split(",").map((keyword) => {
              return <Badge className="bg-chart-1 text-chart-3 rounded-md" key={`${data._id}-${keyword}`}>{keyword}</Badge>;
            })
          ) : (
            <></>
          )}
        </div>
      </div>
      {/* <Separator className="mbs-2" /> */}
    </>
  );
};
