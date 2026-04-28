// File: src/constants/contributeData.js

export const ADD_DS_CODE = `// Step 1: include/algosmith/Graph.hpp
#pragma once
#include <cstddef>
namespace algosmith {
    template <typename T>
    class Graph {
    public:
        void addEdge(const T& u, const T& v);
        // ... declare all public methods
    private:
        // internal state
    };
} // namespace algosmith
#include "../../src/Graph.tpp"

// Step 2: src/Graph.tpp — implement every method

// Step 3: include/algosmith/AlgoSmith.hpp — add one line:
#include <algosmith/Graph.hpp>

// Step 4: tests/test_graph.cpp — write GTests
// Step 5: tests/CMakeLists.txt — add_executable(test_graph ...)
// That's it. Root CMakeLists.txt does NOT need to change.`;
