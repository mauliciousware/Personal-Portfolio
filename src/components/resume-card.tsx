"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  highlights?: readonly string[];
  location?: string;
}
export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  highlights,
  location,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const detailsId = React.useId();
  const label = [title, subtitle, period].filter(Boolean).join(", ");

  return (
    <Card className="group relative flex">
      <div className="flex-none">
        <Avatar className="border size-12 m-auto bg-muted-background dark:bg-foreground">
          <AvatarImage
            src={logoUrl}
            alt={altText}
            className="object-contain"
          />
          <AvatarFallback>{altText[0]}</AvatarFallback>
        </Avatar>
      </div>
      <div className="min-w-0 flex-1 ml-4">
        <CardHeader>
          <div className="flex flex-col items-start gap-x-2 gap-y-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="inline-flex items-center justify-center font-semibold leading-none text-xs sm:text-sm">
              {title}
              {badges && (
                <span className="inline-flex gap-x-1">
                  {badges.map((badge, index) => (
                    <Badge
                      variant="secondary"
                      className="align-middle text-xs"
                      key={index}
                    >
                      {badge}
                    </Badge>
                  ))}
                </span>
              )}
              {highlights && (
                <ChevronRightIcon
                  className={cn(
                    "size-4 translate-x-0 transform opacity-60 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100",
                    isExpanded ? "rotate-90" : "rotate-0"
                  )}
                />
              )}
            </h3>
            <div className="text-xs sm:text-sm tabular-nums text-muted-foreground text-right shrink-0">
              {period}
            </div>
          </div>
          {subtitle && <div className="font-sans text-xs">{subtitle}</div>}
        </CardHeader>
        {location && <div className="text-xs text-muted-foreground">{location}</div>}
        {highlights ? (
          <>
            <button
              type="button"
              className="absolute inset-0 rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={label}
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={() => setIsExpanded((open) => !open)}
            />
            <motion.ul
              id={detailsId}
              aria-hidden={!isExpanded}
              initial={false}
              animate={{
                opacity: isExpanded ? 1 : 0,
                height: isExpanded ? "auto" : 0,
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="list-disc overflow-hidden pl-5 text-xs sm:text-sm"
            >
              {highlights.map((item) => (
                <li key={item} className="pt-2">{item}</li>
              ))}
            </motion.ul>
          </>
        ) : (
          <Link
            href={href || "#"}
            target="_blank"
            aria-label={label}
            className="absolute inset-0 rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
          />
        )}
      </div>
    </Card>
  );
};
