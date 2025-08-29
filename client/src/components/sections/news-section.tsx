import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

export default function NewsSection() {
  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["/api/news"],
  });

  const newsImages = [
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
    "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
    "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300"
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Championship':
        return 'bg-primary text-primary-foreground';
      case 'Training':
        return 'bg-accent text-accent-foreground';
      case 'Recruitment':
        return 'bg-secondary text-primary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  if (isLoading) {
    return (
      <section id="news" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Latest News</h2>
            <p className="text-muted-foreground text-lg">Stay informed with the latest club updates and announcements</p>
          </div>
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading news...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="news" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-news-title">Latest News</h2>
          <p className="text-muted-foreground text-lg" data-testid="text-news-description">
            Stay informed with the latest club updates and announcements
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.length === 0 ? (
            <div className="col-span-full text-center py-8">
              <p className="text-muted-foreground" data-testid="text-no-news">No news articles available at the moment.</p>
            </div>
          ) : (
            articles.slice(0, 6).map((article: any, index: number) => (
              <Card key={article.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow" data-testid={`card-news-${article.id}`}>
                <img 
                  src={newsImages[index % newsImages.length]} 
                  alt={article.title} 
                  className="w-full h-48 object-cover"
                  data-testid={`img-news-${article.id}`}
                />
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <Badge className={getCategoryColor(article.category)} data-testid={`badge-news-category-${article.id}`}>
                      {article.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground" data-testid={`text-news-date-${article.id}`}>
                      {format(new Date(article.publishedAt || article.createdAt), 'MMM d, yyyy')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3" data-testid={`text-news-title-${article.id}`}>
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`text-news-excerpt-${article.id}`}>
                    {article.excerpt}
                  </p>
                  <Button 
                    variant="link" 
                    className="text-primary hover:text-primary/80 font-medium p-0"
                    data-testid={`button-read-more-${article.id}`}
                  >
                    Read More →
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
