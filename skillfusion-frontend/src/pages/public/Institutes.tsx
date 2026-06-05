import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Phone,
  Mail,
  Globe,
  Building2,
  BookOpen,
} from "lucide-react";
import { getAllInstitutes } from "../../api/instituteApi";
import { Institute } from "../../types/Institute";
import Navbar from "../../components/Navbar";
import { Card, CardContent } from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function Institutes() {
  const [institutes, setInstitutes] = useState<Institute[]>([]);
  const [filteredInstitutes, setFilteredInstitutes] = useState<Institute[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchInstitutes();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      setFilteredInstitutes(
        institutes.filter(
          (inst) =>
            inst.name?.toLowerCase().includes(query) ||
            inst.city?.toLowerCase().includes(query) ||
            inst.state?.toLowerCase().includes(query)
        )
      );
    } else {
      setFilteredInstitutes(institutes);
    }
  }, [institutes, searchQuery]);

  const fetchInstitutes = async () => {
    setIsLoading(true);
    try {
      const response = await getAllInstitutes();
      setInstitutes(response.data);
      setFilteredInstitutes(response.data);
    } catch (error) {
      console.error("Failed to fetch institutes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 mb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Browse Institutes
            </h1>
            <p className="mt-1 text-muted-foreground">
              {filteredInstitutes.length} institute
              {filteredInstitutes.length !== 1 && "s"} available
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute w-4 h-4 left-3 top-3 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search institutes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Institute Grid */}
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-xl bg-secondary animate-pulse"
              />
            ))}
          </div>
        ) : filteredInstitutes.length === 0 ? (
          <div className="py-16 text-center">
            <div className="flex items-center justify-center w-16 h-16 mx-auto rounded-full bg-secondary">
              <Building2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              No institutes found
            </h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your search query
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredInstitutes.map((institute) => (
              <Link key={institute.id} to={`/institutes/${institute.id}`}>
                <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:border-primary/20 group">
                  {/* Cover Image */}
                  <div className="relative h-32 bg-gradient-to-r from-primary/20 to-accent/20">
                    {institute.coverImageUrl && (
                      <img
                        src={institute.coverImageUrl}
                        alt={institute.name}
                        className="object-cover w-full h-full"
                      />
                    )}
                    {/* Logo */}
                    <div className="absolute -bottom-6 left-4">
                      <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-card border border-border shadow-sm">
                        {institute.logoUrl ? (
                          <img
                            src={institute.logoUrl}
                            alt={institute.name}
                            className="object-cover w-full h-full rounded-xl"
                          />
                        ) : (
                          <Building2 className="w-7 h-7 text-primary" />
                        )}
                      </div>
                    </div>
                  </div>

                  <CardContent className="pt-10">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {institute.name}
                    </h3>

                    {(institute.city || institute.state) && (
                      <p className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">
                          {institute.city}
                          {institute.state && `, ${institute.state}`}
                        </span>
                      </p>
                    )}

                    {institute.description && (
                      <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                        {institute.description}
                      </p>
                    )}

                    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                      {institute.phone && (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          Contact
                        </span>
                      )}
                      {institute.email && (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Mail className="w-3 h-3" />
                          Email
                        </span>
                      )}
                      {institute.website && (
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Globe className="w-3 h-3" />
                          Website
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
