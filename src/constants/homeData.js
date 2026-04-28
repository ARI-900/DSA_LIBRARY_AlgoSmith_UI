// File: src/constants/homeData.js

export const INSTALL_CODE = `# 1. Clone the repository
git clone https://github.com/your-username/DSA_LIBRARY.git
cd DSA_LIBRARY

# 2. Configure (requires CMake 3.20+ and MinGW-w64 / MSVC)
mkdir build && cd build
cmake .. -G "MinGW Makefiles"

# 3. Build everything
cmake --build .

# 4. Run all 93 tests
ctest --output-on-failure`;

export const QUICK_START = `#include <algosmith/AlgoSmith.hpp>
#include <iostream>

int main() {
    algosmith::LinkedList<int> sll;
    sll.insertAtHead(10);
    sll.insertAtTail(20);
    sll.print();              // [ 10 -> 20 ]

    algosmith::DoublyLinkedList<int> dll;
    dll.insertAtTail(1);
    dll.insertAtTail(2);
    dll.printReverse();       // [ 2 <-> 1 ]

    algosmith::BinarySearchTree<int> bst;
    bst.insert(50); bst.insert(30); bst.insert(70);
    bst.printInOrder();       // [ 30 50 70 ]
    return 0;
}`;

export const FEATURES = [
  { icon: "🖥️", title: "Cross-Platform",       desc: "Builds on Windows, Linux, and macOS via CMake. One command, any machine." },
  { icon: "📐", title: "Scalable Architecture", desc: "Add a new data structure with just 2 files. No changes to root CMakeLists.txt required." },
  { icon: "⚡", title: "Flexible Templates",    desc: "Every class is fully generic — LinkedList<int>, LinkedList<std::string>, or any custom type T." },
  { icon: "🛡️", title: "Exception Safe",        desc: "All destructive operations throw std::out_of_range on invalid input. No silent crashes." },
  { icon: "♻️", title: "Rule of Five",          desc: "Copy, move, and use in STL containers safely. No double-free. No memory leaks." },
  { icon: "✅", title: "93 Tests Passing",      desc: "Every method is covered by GoogleTest — edge cases, exceptions, and Rule of Five." },
  { icon: "🔧", title: "Modern C++17",          desc: "nullptr, [[nodiscard]], noexcept, std::exchange, RAII. No legacy patterns." },
  { icon: "📦", title: "Zero Dependencies",     desc: "Single header include. No external runtime libraries. GoogleTest fetched automatically via CMake FetchContent." },
];
