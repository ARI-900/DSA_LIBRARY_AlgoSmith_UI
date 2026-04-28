// File: src/constants/sandboxData.js

export const MAIN_CPP = `#include <iostream>
#include <vector>
#include <map>
#include <algorithm>
#include <algosmith/AlgoSmith.hpp>

// Full C++17 is available — STL, templates, lambdas,
// structured bindings, std::optional, fold expressions, etc.

int main() {
    // ── Standard C++17 ───────────────────────────────────
    std::vector<int> arr = {3, 2, 1, 5, 4};
    std::sort(arr.begin(), arr.end());

    std::map<int, int> freq;
    for (int x : arr) freq[x]++;

    // ── AlgoSmith Library ────────────────────────────────
    algosmith::LinkedList<int> myList;
    myList.insertAtHead(10);
    myList.insertAtHead(5);
    myList.insertAtTail(20);
    myList.print();   // [ 5 -> 10 -> 20 ]

    algosmith::DoublyLinkedList<int> myDll;
    myDll.insertAtTail(100);
    myDll.insertAtTail(200);
    myDll.printReverse();  // [ 200 <-> 100 ]

    algosmith::BinarySearchTree<int> myBst;
    myBst.insert(50); myBst.insert(30); myBst.insert(70);
    myBst.printInOrder();  // [ 30 50 70 ]

    return 0;
}`;

export const CMAKE_WS = `# user_workspace/CMakeLists.txt
# ─────────────────────────────────────────────────────────
# This is YOUR personal workspace. Edit freely.
# The algosmith library is already linked — just include
# any header and start coding.

add_executable(user_main main.cpp)
target_link_libraries(user_main PRIVATE algosmith)`;

export const GPP_CMD = `# Quick single-file compile (no CMake needed)
g++ -std=c++17 -I include user_workspace/main.cpp -o ws.exe
.\\ws.exe`;

export const CMAKE_CMD = `# Full CMake build (recommended — out-of-source)
mkdir build && cd build
cmake .. -G "Ninja"
cmake --build .
.\\user_workspace\\user_main.exe`;
