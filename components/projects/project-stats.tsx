"use client";

import {
  BarChart3,
  Building2,
  Calendar,
  Clock3,
  MapPin,
  Ruler,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectData, ProjectStat } from "./project-types";

interface ProjectStatsProps {
  project: ProjectData;
}

const iconCycle = [BarChart3, Building2, Calendar, Clock3, MapPin, Ruler, Users];
const colorCycle = [
  "bg-blue-100 text-blue-600",
  "bg-emerald-100 text-emerald-600",
  "bg-purple-100 text-purple-600",
  "bg-orange-100 text-orange-600",
  "bg-pink-100 text-pink-600",
  "bg-cyan-100 text-cyan-600",
  "bg-amber-100 text-amber-600",
];

function formatStatValue(stat: ProjectStat) {
  const num = Number(stat.value.replace(/,/g, ""));
  const display = !isNaN(num) && stat.value.trim() !== ""
    ? num.toLocaleString()
    : stat.value;
  return stat.unit ? `${display} ${stat.unit}` : display;
}

export function ProjectStats({ project }: ProjectStatsProps) {
  const stats: ProjectStat[] = [...(project.stats || [])]
    .filter((s) => s.label.trim() && s.value.trim())
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  const factItems: { label: string; value: string }[] = [];
  if (project.clientName)
    factItems.push({ label: "Client", value: project.clientName });
  if (project.location)
    factItems.push({ label: "Location", value: project.location });
  if (project.projectDuration)
    factItems.push({ label: "Duration", value: project.projectDuration });
  if (project.projectStatus) {
    const labels: Record<string, string> = {
      planning: "Planning",
      in_progress: "In Progress",
      completed: "Completed",
      on_hold: "On Hold",
      cancelled: "Cancelled",
    };
    factItems.push({
      label: "Status",
      value: labels[project.projectStatus] || project.projectStatus,
    });
  }

  if (stats.length === 0 && factItems.length === 0) return null;

  return (
    <section className="border-y border-border/60 bg-muted/20 py-14 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge
              variant="outline"
              className="mb-3 gap-2 rounded-full border-primary/20 bg-primary/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary"
            >
              <BarChart3 className="size-3.5 text-accent" />
              Project Metrics
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              By the <span className="text-accent">Numbers.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            Key figures and facts from {project.title} — scope, scale, and
            delivery details at a glance.
          </p>
        </div>

        {stats.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = iconCycle[i % iconCycle.length];
              const color = colorCycle[i % colorCycle.length];
              return (
                <Card
                  key={stat.label + i}
                  className="group rounded-md border-border/70 bg-card p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-5">
                    <div
                      className={`mb-4 flex size-10 items-center justify-center rounded-md ${color}`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <p className="text-2xl font-black tracking-tight text-primary sm:text-3xl">
                      {formatStatValue(stat)}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {factItems.length > 0 && (
          <div
            className={`grid grid-cols-2 gap-4 sm:grid-cols-4 ${
              stats.length > 0 ? "mt-4" : ""
            }`}
          >
            {factItems.map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-border/70 bg-card px-4 py-3"
              >
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 truncate text-sm font-bold text-primary">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
