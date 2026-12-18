
"use client";

import { useMemo, useState } from "react";

import {
    ContributionGraph,
    ContributionGraphBlock,
    ContributionGraphCalendar,
    ContributionGraphFooter,
    Activity,
    ContributionGraphLegend,
    ContributionGraphTotalCount,
} from "@/components/kibo-ui/contribution-graph";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { cn } from "cn";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { format } from "date-fns";

interface Props {
    data: Activity[];
}

const blockClassName = cn(
    'cursor-pointer',
    'data-[level="0"]:fill-primary/5',
    'data-[level="1"]:fill-primary/20',
    'data-[level="2"]:fill-primary/40',
    'data-[level="3"]:fill-primary/60',
    'data-[level="4"]:fill-primary/80]'
);

export function GithubContributionChart({ data }: Props) {
    const years = useMemo(
        () =>
            [...new Set(data.map((item) => item.date.slice(0, 4)))]
                .sort((a, b) => Number(b) - Number(a)),
        [data]
    );

    const [selectedYear, setSelectedYear] = useState(
        years[0] ?? new Date().getFullYear().toString()
    );

    const filteredData = useMemo(
        () => data.filter((item) => item.date.startsWith(selectedYear)),
        [data, selectedYear]
    );

    return (
        <TooltipProvider>
            <ContributionGraph data={filteredData} blockMargin={1.85} blockSize={12} blockRadius={0}>
                <ContributionGraphCalendar>
                    {({ activity, dayIndex, weekIndex }) => (
                        <Tooltip>
                            <TooltipTrigger render={
                                <g>
                                    <ContributionGraphBlock
                                        activity={activity}
                                        className={blockClassName}
                                        dayIndex={dayIndex}
                                        weekIndex={weekIndex}
                                    />
                                </g>
                            }
                            />
                            <TooltipContent>
                                {activity.count} contributions
                                {" on "}
                                {format(new Date(activity.date), "d MMMM y")}
                            </TooltipContent>
                        </Tooltip>
                    )}
                </ContributionGraphCalendar>

                <ContributionGraphFooter>
                    <ContributionGraphTotalCount>
                        {({ totalCount, year }) => (
                            <div className="text-sm text-muted-foreground flex items-center gap-2">
                                <span>
                                    {totalCount} contributions in
                                </span>

                                <Select
                                    value={selectedYear}
                                    onValueChange={(value) => {
                                        if (value) setSelectedYear(value);
                                    }}
                                >
                                    <SelectTrigger className="w-27.5">
                                        <SelectValue />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {years.map((year) => (
                                            <SelectItem key={year} value={year}>
                                                {year}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    </ContributionGraphTotalCount>
                    <ContributionGraphLegend />
                </ContributionGraphFooter>
            </ContributionGraph>
        </TooltipProvider>
    );
}
