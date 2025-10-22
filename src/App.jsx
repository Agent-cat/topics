import React, { useState } from "react";
import { courseData } from "./constants/constants.jsx";
import { ChevronRight, ChevronDown, Code, Rocket } from "lucide-react";

const App = () => {
  const [expandedNodes, setExpandedNodes] = useState(new Set(["root"]));
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleNode = (nodeId) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const selectNode = (node) => {
    setSelectedNode(node);
  };

  const searchNodes = (node, term) => {
    if (!term) return false;
    const lowerTerm = term.toLowerCase();

    if (node.title?.toLowerCase().includes(lowerTerm)) return true;
    if (node.items?.some((item) => item.toLowerCase().includes(lowerTerm)))
      return true;
    if (node.children?.some((child) => searchNodes(child, term))) return true;

    return false;
  };

  const renderNode = (node, level = 0) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;
    const Icon = node.icon || Code;

    const matchesSearch = !searchTerm || searchNodes(node, searchTerm);
    if (!matchesSearch) return null;

    const isPhase = level === 0;
    const isModule = level === 1;

    return (
      <div
        key={node.id}
        className={`transition-all duration-300 ease-out ${
          level > 0 ? "ml-6 md:ml-8" : ""
        }`}
        style={{
          animation: "slideIn 0.4s ease-out",
        }}
      >
        <div
          className={`
            group relative flex items-center gap-3 p-4 rounded-xl cursor-pointer
            transition-all duration-300 ease-out
            ${
              isPhase
                ? "mb-4 bg-linear-to-r from-white/10 to-white/5 hover:from-white/15 hover:to-white/10 border border-white/10"
                : ""
            }
            ${
              isModule
                ? "mb-2 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10"
                : ""
            }
            ${!isPhase && !isModule ? "hover:bg-white/5" : ""}
            ${
              selectedNode?.id === node.id
                ? "bg-white/15 border-l-4 border-white shadow-lg shadow-white/10"
                : ""
            }
          `}
          onClick={() => {
            if (hasChildren || node.items) toggleNode(node.id);
            selectNode(node);
          }}
        >
          {(hasChildren || node.items) && (
            <div className="transition-transform duration-300 ease-out transform group-hover:scale-110">
              {isExpanded ? (
                <ChevronDown size={isPhase ? 24 : 20} className="text-white" />
              ) : (
                <ChevronRight
                  size={isPhase ? 24 : 20}
                  className="text-gray-400"
                />
              )}
            </div>
          )}

          <div
            className={`
            p-2 md:p-3 rounded-lg transition-all duration-300 ease-out
            transform group-hover:scale-110 group-hover:rotate-3
            ${node.color || "bg-linear-to-br from-gray-700 to-gray-800"}
          `}
          >
            <Icon size={isPhase ? 24 : 20} className="text-white" />
          </div>

          <div className="flex-1">
            <span
              className={`
              font-semibold transition-colors duration-300
              ${
                isPhase
                  ? "text-xl md:text-2xl"
                  : isModule
                  ? "text-base md:text-lg"
                  : "text-sm md:text-base"
              }
              group-hover:text-white
            `}
            >
              {node.title}
            </span>
            {node.description && (
              <p className="text-xs md:text-sm text-gray-400 mt-1 group-hover:text-gray-300 transition-colors">
                {node.description}
              </p>
            )}
          </div>

          {node.items && (
            <span className="hidden md:block text-xs md:text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
              {node.items.length} topics
            </span>
          )}
        </div>

        {isExpanded && (
          <div className="overflow-hidden">
            {hasChildren && (
              <div className="mt-2 space-y-2 border-l-2 border-gray-800 ml-4 pl-2">
                {node.children.map((child) => renderNode(child, level + 1))}
              </div>
            )}

            {node.items && (
              <div className="mt-3 ml-8 md:ml-12 space-y-2 animate-fadeIn">
                {node.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="
                      flex items-center gap-3 p-3 rounded-lg
                      bg-black/30 border border-white/5
                      text-gray-300 hover:text-white hover:bg-white/5 hover:border-white/10
                      transition-all duration-300 ease-out
                      transform hover:translate-x-1
                    "
                    style={{
                      animation: `fadeIn 0.3s ease-out ${idx * 0.05}s both`,
                    }}
                  >
                    <div className="w-2 h-2 rounded-full bg-gradient-to-br from-gray-500 to-gray-700 flex-shrink-0" />
                    <span className="text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const getTotalTopics = (node) => {
    let count = node.items?.length || 0;
    if (node.children) {
      node.children.forEach((child) => {
        count += getTotalTopics(child);
      });
    }
    return count;
  };

  const totalTopics = getTotalTopics(courseData);

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideDown {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 1000px; }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #111;
        }

        ::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-linear-to-b from-gray-900 to-black border-b border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <Rocket size={16} className="text-white" />
              <span className="text-sm text-gray-300">
                Your Path to Full Stack Mastery
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold bg-linear-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent leading-tight">
              Full Stack Development
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              A comprehensive journey from fundamentals to advanced architecture
            </p>

            <div className="flex flex-wrap gap-6 justify-center text-sm pt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-linear-to-r from-gray-400 to-gray-600" />
                <span className="text-gray-300">3 Learning Phases</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-linear-to-r from-gray-500 to-gray-700" />
                <span className="text-gray-300">
                  {totalTopics} Total Topics
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-linear-to-r from-gray-600 to-gray-800" />
                <span className="text-gray-300">Beginner to Advanced</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-8 border border-white/10 shadow-2xl">
              <div className="space-y-3">
                {courseData.children.map((phase) => renderNode(phase, 0))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
