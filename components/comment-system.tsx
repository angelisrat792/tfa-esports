"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth"
import { useUserEngagement } from "@/lib/user-engagement"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Reply, Heart } from "lucide-react"

interface CommentSystemProps {
  entityId: string
  entityType: "match" | "news" | "player"
}

export function CommentSystem({ entityId, entityType }: CommentSystemProps) {
  const { user } = useAuth()
  const { comments, addComment, getComments } = useUserEngagement()
  const [newComment, setNewComment] = useState("")
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")

  const entityComments = getComments(entityId)

  const handleAddComment = () => {
    if (!newComment.trim() || !user) return

    addComment(entityId, newComment)
    setNewComment("")
  }

  const handleAddReply = (parentId: string) => {
    if (!replyContent.trim() || !user) return

    addComment(entityId, replyContent, parentId)
    setReplyContent("")
    setReplyTo(null)
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-5 w-5" />
        <h3 className="text-lg font-semibold">Comments ({entityComments.length})</h3>
      </div>

      {/* Add Comment */}
      {user ? (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <Textarea
                placeholder="Share your thoughts..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[100px]"
              />
              <div className="flex justify-end">
                <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                  Post Comment
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Please log in to join the discussion.</p>
          </CardContent>
        </Card>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {entityComments.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">No comments yet. Be the first to share your thoughts!</p>
            </CardContent>
          </Card>
        ) : (
          entityComments.map((comment) => (
            <Card key={comment.id}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Comment Header */}
                  <div className="flex items-center gap-3">
                    <img
                      src={comment.avatar || "/placeholder.svg"}
                      alt={comment.username}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="font-medium">{comment.username}</p>
                      <p className="text-sm text-muted-foreground">{formatDate(comment.timestamp)}</p>
                    </div>
                  </div>

                  {/* Comment Content */}
                  <p className="text-sm leading-relaxed">{comment.content}</p>

                  {/* Comment Actions */}
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      <Heart className="h-4 w-4 mr-1" />
                      Like
                    </Button>
                    {user && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2"
                        onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
                      >
                        <Reply className="h-4 w-4 mr-1" />
                        Reply
                      </Button>
                    )}
                  </div>

                  {/* Reply Form */}
                  {replyTo === comment.id && user && (
                    <div className="ml-8 space-y-3 pt-3 border-t">
                      <Textarea
                        placeholder="Write a reply..."
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        className="min-h-[80px]"
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleAddReply(comment.id)} disabled={!replyContent.trim()}>
                          Reply
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setReplyTo(null)
                            setReplyContent("")
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ml-8 space-y-3 pt-3 border-t">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="space-y-2">
                          <div className="flex items-center gap-3">
                            <img
                              src={reply.avatar || "/placeholder.svg"}
                              alt={reply.username}
                              className="w-6 h-6 rounded-full"
                            />
                            <div>
                              <p className="font-medium text-sm">{reply.username}</p>
                              <p className="text-xs text-muted-foreground">{formatDate(reply.timestamp)}</p>
                            </div>
                          </div>
                          <p className="text-sm leading-relaxed ml-9">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
