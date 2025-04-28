import { Comment } from "@/types/tutorial";
import { formatDistanceToNow } from "date-fns";
import Avatar from "antd/es/avatar/Avatar";

interface CommentListProps {
  comments: Comment[];
}

export function CommentList({ comments }: CommentListProps) {
  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-4">
          <Avatar src={comment.author.avatar} alt={comment.author.name} />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-[#37255b]">
                {comment.author.name}
              </span>
              <span className="text-sm text-[#37255b]/60">
                {formatDistanceToNow(new Date(comment.createdAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
            <p className="text-[#37255b]/80">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
