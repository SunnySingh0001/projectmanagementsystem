import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProjectCard from "../Project/ProjectCard";
import { fetchProjects, searchProjects } from "@/Redux/Project/Action";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RadioGroupItem } from "@radix-ui/react-radio-group";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";

export const tags = [
  "all", "react", "nextjs", "spring boot", "mysql", "mongodb",
  "angular", "python", "flask", "django",
];

export const ProjectList = () => {
  const [keyword, setKeyword] = useState("");
  const dispatch = useDispatch();
  const { projects, searchProjects: searchedProjects, loading, error } = useSelector((store) => store.project);

  useEffect(() => {
    dispatch(fetchProjects({}));
  }, [dispatch]);

  const handleFilterCategory = (value) => {
    dispatch(fetchProjects({ category: value === "all" ? undefined : value }));
  };

  const handleFilterTags = (value) => {
    dispatch(fetchProjects({ tag: value === "all" ? undefined : value }));
  };

  const onSearchInputChange = (e) => {
    const searchText = e.target.value;
    setKeyword(searchText);
    if (searchText.trim() === "") {
      dispatch(fetchProjects({}));
    } else {
      dispatch(searchProjects(searchText));
    }
  };

  const projectListToRender = keyword ? searchedProjects : projects;

  if (loading) return <div className="text-center py-8 text-gray-500">Loading projects...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;

  return (
    <div className="relative px-5 lg:px-0 lg:flex gap-5 justify-center py-5 bg-gray-100 text-black">
      {/* Filter Section */}
      <section className="filterSection">
        <Card className="p-5 sticky top-10 bg-white border border-gray-300 text-black rounded-lg shadow">
          <div className="text-xl font-bold text-center text-gray-700 border-b pb-2 mb-4">
            Filters
          </div>

          <CardContent>
            <ScrollArea className="space-y-8 h-[79vh] pr-2">
              {/* Category Filter */}
              <div>
                <h2 className="text-gray-600 font-semibold border-b pb-1">Category</h2>
                <RadioGroup className="space-y-2 pt-4" defaultValue="all" onValueChange={handleFilterCategory}>
                  {["all", "fullstack", "frontend", "backend"].map((cat) => (
                    <Label
                      key={cat}
                      htmlFor={`category-${cat}`}
                      className="flex items-center gap-2 px-3 py-2 rounded border border-gray-200 hover:bg-gray-100 transition cursor-pointer"
                    >
                      <RadioGroupItem
                        value={cat}
                        id={`category-${cat}`}
                        className="peer hidden"
                      />
                      <div className="w-4 h-4 rounded-full border-2 border-gray-400 peer-checked:border-gray-800 transition"></div>
                      <span className="capitalize text-gray-800">{cat}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              {/* Tag Filter */}
              <div>
                <h2 className="text-gray-600 font-semibold border-b pb-1">Tag</h2>
                <RadioGroup className="space-y-2 pt-4" defaultValue="all" onValueChange={handleFilterTags}>
                  {tags.map((tag) => (
                    <Label
                      key={tag}
                      htmlFor={`tag-${tag}`}
                      className="flex items-center gap-2 px-3 py-2 rounded border border-gray-200 hover:bg-gray-100 transition cursor-pointer"
                    >
                      <RadioGroupItem
                        value={tag}
                        id={`tag-${tag}`}
                        className="peer hidden"
                      />
                      <div className="w-4 h-4 rounded-full border-2 border-gray-400 peer-checked:border-gray-800 transition"></div>
                      <span className="capitalize text-gray-800">{tag}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </section>

      {/* Project List Section */}
      <section className="projectListSection w-full lg:w-[48rem]">
        <div className="flex gap-2 items-center pb-5 justify-between">
          <div className="relative p-0 w-full">
            <Input
              onChange={onSearchInputChange}
              value={keyword}
              placeholder="Search project"
              className="px-9 bg-white text-gray-900 placeholder:text-gray-500 border border-gray-400"
            />
            <MagnifyingGlassIcon className="absolute top-3 left-4 text-gray-400" />
          </div>
        </div>

        {/* Project Cards */}
        <div className="space-y-5 min-h-[74vh]">
          {projectListToRender?.length > 0 ? (
            projectListToRender.map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))
          ) : (
            <p className="text-center text-gray-500 mt-10">
              {keyword ? "No matching projects found" : "No projects available"}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
