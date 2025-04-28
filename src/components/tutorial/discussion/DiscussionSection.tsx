import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Comment } from '@/types/tutorial';
import { CommentList } from './CommentList';

interface DiscussionSectionProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
}

export function DiscussionSection({ comments, onAddComment }: DiscussionSectionProps) {
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      onAddComment(comment);
      setComment('');
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-[#37255b]">Discussion</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts or ask a question..."
          className="min-h-[100px] border-[#d6d8ff]"
        />
        <Button 
          type="submit"
          className="bg-[#4120a9] hover:bg-[#37255b]"
          disabled={!comment.trim()}
        >
          Post Comment
        </Button>
      </form>

      <CommentList comments={comments} />
    </div>
  );
}