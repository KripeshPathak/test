import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import AdminLayout from "@/components/layout/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertNewsArticleSchema } from "@shared/schema";
import { Plus, Edit, Trash2, Newspaper, FileText } from "lucide-react";
import { format } from "date-fns";
import { z } from "zod";

const articleFormSchema = insertNewsArticleSchema.extend({
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
});

export default function AdminNews() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [articleDialogOpen, setArticleDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<any>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: articles = [], isLoading: articlesLoading } = useQuery({
    queryKey: ["/api/admin/news"],
    enabled: isAuthenticated,
  });

  const articleForm = useForm({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      title: "",
      content: "",
      excerpt: "",
      category: "",
      status: "draft",
    },
  });

  const createArticleMutation = useMutation({
    mutationFn: async (data: z.infer<typeof articleFormSchema>) => {
      await apiRequest("POST", "/api/admin/news", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/news"] });
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Success", description: "Article created successfully" });
      setArticleDialogOpen(false);
      articleForm.reset();
      setEditingArticle(null);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({ title: "Error", description: "Failed to create article", variant: "destructive" });
    },
  });

  const updateArticleMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      await apiRequest("PUT", `/api/admin/news/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/news"] });
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Success", description: "Article updated successfully" });
      setArticleDialogOpen(false);
      articleForm.reset();
      setEditingArticle(null);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({ title: "Error", description: "Failed to update article", variant: "destructive" });
    },
  });

  const deleteArticleMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/news/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/news"] });
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Success", description: "Article deleted successfully" });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({ title: "Error", description: "Failed to delete article", variant: "destructive" });
    },
  });

  const categories = [
    "Championship",
    "Training",
    "Recruitment", 
    "Events",
    "General"
  ];

  const onSubmit = (data: z.infer<typeof articleFormSchema>) => {
    if (editingArticle) {
      updateArticleMutation.mutate({ id: editingArticle.id, data });
    } else {
      createArticleMutation.mutate(data);
    }
  };

  const publishArticle = (id: string) => {
    updateArticleMutation.mutate({ id, data: { status: "published" } });
  };

  return (
    <AdminLayout currentSection="news" title="News & Events Management" description="Create and manage news articles and announcements">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">News & Events Management</h2>
          <Dialog open={articleDialogOpen} onOpenChange={setArticleDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-article">
                <Plus className="w-4 h-4 mr-2" />
                Create Article
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingArticle ? "Edit Article" : "Create New Article"}</DialogTitle>
              </DialogHeader>
              <Form {...articleForm}>
                <form onSubmit={articleForm.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={articleForm.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Article title" data-testid="input-article-title" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={articleForm.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger data-testid="select-article-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((category) => (
                                <SelectItem key={category} value={category}>
                                  {category}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={articleForm.control}
                    name="excerpt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Excerpt</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Brief summary..." data-testid="input-article-excerpt" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={articleForm.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Content</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={8} placeholder="Write your article content here..." data-testid="textarea-article-content" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={articleForm.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger data-testid="select-article-status">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="draft">Draft</SelectItem>
                              <SelectItem value="published">Published</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex space-x-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        articleForm.setValue("status", "draft");
                        articleForm.handleSubmit(onSubmit)();
                      }}
                      disabled={createArticleMutation.isPending || updateArticleMutation.isPending}
                      data-testid="button-save-draft"
                    >
                      Save Draft
                    </Button>
                    <Button
                      type="button"
                      className="flex-1"
                      onClick={() => {
                        articleForm.setValue("status", "published");
                        articleForm.handleSubmit(onSubmit)();
                      }}
                      disabled={createArticleMutation.isPending || updateArticleMutation.isPending}
                      data-testid="button-publish-article"
                    >
                      {createArticleMutation.isPending || updateArticleMutation.isPending ? "Saving..." : "Publish"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid md:grid-cols-1 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Articles</CardTitle>
            </CardHeader>
            <CardContent>
              {articlesLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="mt-4 text-muted-foreground">Loading articles...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {articles.map((article: any) => (
                    <div key={article.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors" data-testid={`card-article-${article.id}`}>
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-card-foreground" data-testid={`text-article-title-${article.id}`}>
                          {article.title}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setEditingArticle(article);
                              articleForm.reset({
                                title: article.title,
                                content: article.content,
                                excerpt: article.excerpt,
                                category: article.category,
                                status: article.status,
                              });
                              setArticleDialogOpen(true);
                            }}
                            data-testid={`button-edit-article-${article.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() => deleteArticleMutation.mutate(article.id)}
                            data-testid={`button-delete-article-${article.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2" data-testid={`text-article-excerpt-${article.id}`}>
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" data-testid={`badge-article-category-${article.id}`}>
                            {article.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground" data-testid={`text-article-date-${article.id}`}>
                            {article.publishedAt ? `Published ${format(new Date(article.publishedAt), "MMM d, yyyy")}` : 
                             `Created ${format(new Date(article.createdAt), "MMM d, yyyy")}`}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={article.status === "published" ? "default" : "secondary"} data-testid={`badge-article-status-${article.id}`}>
                            {article.status}
                          </Badge>
                          {article.status === "draft" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => publishArticle(article.id)}
                              disabled={updateArticleMutation.isPending}
                              data-testid={`button-publish-${article.id}`}
                            >
                              Publish
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {articles.length === 0 && (
                    <div className="text-center py-8">
                      <Newspaper className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No articles found</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
