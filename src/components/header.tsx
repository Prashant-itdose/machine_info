"use client";

import { Cnc } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { ImagePlaceholder } from "@/lib/placeholder-images";

export function Header() {
  const avatarImage: ImagePlaceholder | undefined = PlaceHolderImages.find(img => img.id === 'user-avatar');
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-3">
        <Cnc className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-bold tracking-tight">MachineMap Pro</h1>
      </div>
      <Avatar className="h-9 w-9">
        {avatarImage && (
            <AvatarImage src={avatarImage.imageUrl} alt="User avatar" data-ai-hint={avatarImage.imageHint} />
        )}
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    </header>
  );
}
