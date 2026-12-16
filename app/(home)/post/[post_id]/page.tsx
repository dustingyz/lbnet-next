import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { HighLightCode } from "@/components/hl-code";
import { dummyData } from "@/lib/utils";

interface Props {
  params: Promise<{
    post_id: string;
  }>;
}

const PostPage = async ({ params }: Props) => {
  const { post_id } = await params;
  const postContent = await dummyData(post_id);

  return (
    <div className="typeset typeset-docs lg:">
      {/* <div>{post_id}</div> */}
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code: ({ children, ...props }) => {
            const match = /language-(\w+)/.exec(props.className || "");
            if (!match) {
              return <code {...props}></code>;
            }
            return <HighLightCode>{children?.toString() || ""}</HighLightCode>;
          },
        }}
      >
        {postContent}
      </ReactMarkdown>
    </div>
  );
};

export default PostPage;
