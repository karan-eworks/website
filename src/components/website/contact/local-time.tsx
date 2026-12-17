"use client";

import { Clock } from "lucide-react";
import { useEffect, useState } from "react";

export function KathmanduStudioTime() {
	const [timeString, setTimeString] = useState<string>("");

	useEffect(() => {
		function updateTime() {
			try {
				const now = new Date();
				const formatted = new Intl.DateTimeFormat("en-US", {
					timeZone: "Asia/Kathmandu",
					hour: "numeric",
					minute: "2-digit",
					hour12: true,
				}).format(now);
				setTimeString(formatted);
			} catch {
				setTimeString("10:00 AM");
			}
		}

		updateTime();
		const interval = setInterval(updateTime, 1000 * 30);
		return () => clearInterval(interval);
	}, []);

	return (
		<div className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-surface-muted px-2.5 py-1 font-mono text-muted-foreground text-xs">
			<Clock className="size-3 text-primary" />
			<span>{timeString ? `${timeString} NPT` : "Kathmandu · GMT+5:45"}</span>
		</div>
	);
}
