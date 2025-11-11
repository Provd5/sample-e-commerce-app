import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@radix-ui/react-collapsible";
import { ChevronDown } from "lucide-react";
import { type FC, use } from "react";

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenuButton,
  SidebarMenuSkeleton,
} from "@/components/ui/sidebar";
import { fetchArtists } from "@/lib/queries/artist";
import { fetchArtStyles } from "@/lib/queries/artStyle";

import { ArtsListSidebarContentItems } from "./arts-list-sidebar-content-items";

export const ArtsListSidebarContent: FC = () => {
  const [artists, artStyles] = use(
    Promise.all([fetchArtists(), fetchArtStyles()]),
  );

  return (
    <>
      <SidebarContent>
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarMenuButton asChild variant={"outline"}>
              <CollapsibleTrigger>
                Art Styles
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </CollapsibleTrigger>
            </SidebarMenuButton>
            <CollapsibleContent>
              <SidebarGroupContent>
                <ArtsListSidebarContentItems
                  category="artStyle"
                  items={artStyles}
                />
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Collapsible className="group/collapsible">
          <SidebarGroup>
            <SidebarMenuButton asChild variant={"outline"}>
              <CollapsibleTrigger>
                Artists
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </CollapsibleTrigger>
            </SidebarMenuButton>
            <CollapsibleContent>
              <SidebarGroupContent>
                <ArtsListSidebarContentItems
                  category="artist"
                  items={artists}
                />
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>
    </>
  );
};

export const ArtsListSidebarContentSkeleton: FC = () => {
  return (
    <>
      <SidebarContent>
        <SidebarGroup>
          {Array.from({ length: 10 }).map((_, i) => (
            <SidebarMenuSkeleton key={i} />
          ))}
        </SidebarGroup>
      </SidebarContent>
    </>
  );
};
