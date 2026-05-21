import { useState } from "react";
import { Search, Filter, Circle, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useNavigate } from "react-router";

interface Machine {
  id: string;
  name: string;
  type: string;
  status: "healthy" | "warning" | "critical";
  location: string;
  vibration: number;
  temperature: number;
  current: number;
  rul: number;
  lastMaintenance: string;
  image: string;
}

export function MachinesTab() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const navigate = useNavigate();

  const machines: Machine[] = [
    {
      id: "P-101",
      name: "Centrifugal Pump P-101",
      type: "Pump",
      status: "healthy",
      location: "Processing Line A",
      vibration: 3.2,
      temperature: 68,
      current: 42,
      rul: 87,
      lastMaintenance: "2026-04-15",
      image:
        "https://images.unsplash.com/photo-1765218933298-dc55fdfb517a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: "M-202",
      name: "High-Speed Mixer M-202",
      type: "Mixer",
      status: "warning",
      location: "Processing Line B",
      vibration: 7.8,
      temperature: 78,
      current: 51,
      rul: 42,
      lastMaintenance: "2026-03-28",
      image:
        "https://images.unsplash.com/photo-1764114235916-74de69e6851f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: "SD-301",
      name: "Spray Dryer SD-301",
      type: "Dryer",
      status: "critical",
      location: "Drying Section",
      vibration: 9.4,
      temperature: 86,
      current: 57,
      rul: 12,
      lastMaintenance: "2026-04-01",
      image:
        "https://images.unsplash.com/photo-1717386255773-1e3037c81788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: "C-401",
      name: "Air Compressor C-401",
      type: "Compressor",
      status: "healthy",
      location: "Utility Room",
      vibration: 2.9,
      temperature: 65,
      current: 38,
      rul: 91,
      lastMaintenance: "2026-04-20",
      image:
        "https://images.unsplash.com/photo-1717386255785-59c670564341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "var(--teal)";
      case "warning":
        return "var(--amber)";
      case "critical":
        return "#EF4444";
      default:
        return "var(--muted-gray)";
    }
  };

  const filteredMachines = machines.filter((machine) => {
    const matchesSearch =
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || machine.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[300px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-gray)]" />
            <input
              type="text"
              placeholder="Search machines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-[var(--border-gray)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--electric-blue)] focus:border-transparent"
              style={{ fontFamily: "var(--font-body)" }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-[var(--muted-gray)]" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 border border-[var(--border-gray)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--electric-blue)] focus:border-transparent"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <option value="all">All Status</option>
            <option value="healthy">Healthy</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Machine Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredMachines.map((machine) => (
          <div
            key={machine.id}
            className="bg-white rounded-lg border border-[var(--border-gray)] overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => navigate(`/machines/${machine.id}`)}
          >
            <div className="flex">
              <div className="w-1/3 relative">
                <ImageWithFallback
                  src={machine.image}
                  alt={machine.name}
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute top-3 right-3">
                  <Circle
                    className="w-3 h-3"
                    fill={getStatusColor(machine.status)}
                    stroke="none"
                  />
                </div>
              </div>
              <div className="flex-1 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div
                      className="text-xs mb-1"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted-gray)",
                      }}
                    >
                      {machine.type} · {machine.id}
                    </div>
                    <h3
                      className="text-sm mb-1"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 600,
                        color: "var(--near-black)",
                      }}
                    >
                      {machine.name}
                    </h3>
                    <div
                      className="text-xs"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted-gray)",
                      }}
                    >
                      {machine.location}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--muted-gray)]" />
                </div>

                <div className="grid grid-cols-3 gap-3 mb-3 text-xs">
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted-gray)",
                      }}
                    >
                      Vibration
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontWeight: 600,
                        color: "var(--near-black)",
                      }}
                    >
                      {machine.vibration} mm/s
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted-gray)",
                      }}
                    >
                      Temp
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontWeight: 600,
                        color: "var(--near-black)",
                      }}
                    >
                      {machine.temperature}°C
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted-gray)",
                      }}
                    >
                      Current
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontWeight: 600,
                        color: "var(--near-black)",
                      }}
                    >
                      {machine.current}A
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-gray)] flex items-center justify-between text-xs">
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--muted-gray)",
                      }}
                    >
                      RUL:{" "}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontWeight: 600,
                        color:
                          machine.rul < 30
                            ? "#EF4444"
                            : machine.rul < 60
                              ? "var(--amber)"
                              : "var(--teal)",
                      }}
                    >
                      {machine.rul} days
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--muted-gray)",
                    }}
                  >
                    Last:{" "}
                    {new Date(machine.lastMaintenance).toLocaleDateString(
                      "id-ID",
                      {
                        day: "numeric",
                        month: "short",
                      },
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMachines.length === 0 && (
        <div className="bg-white rounded-lg border border-[var(--border-gray)] p-12 text-center">
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--muted-gray)",
            }}
          >
            No machines found matching your filters
          </p>
        </div>
      )}
    </div>
  );
}
