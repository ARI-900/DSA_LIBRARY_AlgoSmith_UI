// File: src/data/dsData.js

export const SLL_DATA = {
  id: "sll", title: "Singly LinkedList", subtitle: "algosmith::LinkedList<T>",
  include: `#include <algosmith/LinkedList.hpp>\n// or pull everything at once:\n#include <algosmith/AlgoSmith.hpp>`,
  description: `A linked list is one of the most fundamental data structures in computer science. Unlike arrays, it does not store elements in contiguous memory — instead, each element (called a node) holds its data and a pointer to the next node, forming a chain. This makes insertions and deletions at known positions extremely efficient, without the need to shift elements.

The Singly LinkedList in AlgoSmith is implemented with both a head_ and a tail_ pointer. The head_ always tracks the front of the list, enabling O(1) prepends. The tail_ tracks the back, enabling O(1) appends without traversal — a deliberate performance design decision. Every operation is exception-safe: destructive methods throw std::out_of_range on invalid input rather than silently crashing. The full Rule of Five is implemented, making this class safe to copy, move, and use inside STL containers.`,
  complexity: [
    { method: "insertAtHead()",     time: "O(1)", space: "O(1)" },
    { method: "insertAtTail()",     time: "O(1)", space: "O(1)", note: "tail_ pointer" },
    { method: "insertAtPosition()", time: "O(n)", space: "O(1)" },
    { method: "deleteAtHead()",     time: "O(1)", space: "O(1)" },
    { method: "deleteAtTail()",     time: "O(n)", space: "O(1)", note: "singly-linked, must walk" },
    { method: "deleteByValue()",    time: "O(n)", space: "O(1)" },
    { method: "searchInList()",     time: "O(n)", space: "O(1)" },
    { method: "getSize()",          time: "O(1)", space: "O(1)" },
  ],
  methods: [
    { group: "Constructors / Rule of Five", items: [
      { sig: "LinkedList()",                            desc: "Default constructor. Creates an empty list.",                                                        throws: null },
      { sig: "LinkedList(const LinkedList& other)",     desc: "Copy constructor. Deep copies every node independently.",                                            throws: null },
      { sig: "LinkedList(LinkedList&& other) noexcept", desc: "Move constructor. Transfers ownership of all nodes in O(1). Source becomes empty.",                  throws: null },
      { sig: "operator=(const LinkedList& other)",      desc: "Copy assignment using copy-and-swap idiom. Provides strong exception safety.",                        throws: null },
      { sig: "operator=(LinkedList&& other) noexcept",  desc: "Move assignment. Clears current list, then steals other's head_, tail_, and size_.",                 throws: null },
      { sig: "~LinkedList()",                           desc: "Destructor. Walks the list and frees every node automatically (RAII). No manual cleanup needed.",     throws: null },
    ]},
    { group: "Modifiers", items: [
      { sig: "void insertAtHead(const T& value)",                    desc: "Inserts a new node at the front. Updates tail_ if the list was previously empty.",                                               throws: null },
      { sig: "void insertAtTail(const T& value)",                    desc: "Inserts a new node at the back in O(1) via the tail_ pointer. No traversal needed.",                                            throws: null },
      { sig: "void insertAtPosition(std::size_t pos, const T& val)", desc: "Inserts at index pos. pos=0 → insertAtHead, pos≥size → insertAtTail, otherwise walks to pos-1 and rewires.",                   throws: null },
      { sig: "void deleteAtHead()",                                  desc: "Removes the front node. Fixes tail_ if the list becomes empty.",                                                                 throws: "std::out_of_range if list is empty" },
      { sig: "void deleteAtTail()",                                  desc: "Removes the last node. Must walk to the second-last node first — O(n) limitation of singly-linked structure.",                   throws: "std::out_of_range if list is empty" },
      { sig: "void deleteByValue(const T& value)",                   desc: "Scans and removes the first node matching value. Updates tail_ if the removed node was the last one.",                          throws: "std::out_of_range if empty or not found" },
    ]},
    { group: "Accessors", items: [
      { sig: "[[nodiscard]] bool isEmpty() const noexcept",                  desc: "Returns true if the list contains no nodes.",                          throws: null },
      { sig: "[[nodiscard]] std::size_t getSize() const noexcept",           desc: "Returns the number of nodes in O(1). Tracked internally.",             throws: null },
      { sig: "[[nodiscard]] bool searchInList(const T& val) const noexcept", desc: "Linear scan. Returns true if value is found anywhere in the list.",    throws: null },
    ]},
    { group: "Display", items: [
      { sig: "void print(std::ostream& os = std::cout) const", desc: "Prints the list as: [ 1 -> 2 -> 3 ]. Prints [ EMPTY ] if list has no nodes.", throws: null },
    ]},
  ],
  examples: [
    { title: "Basic Insertions", code: `algosmith::LinkedList<int> list;

list.insertAtHead(10);        // [ 10 ]
list.insertAtHead(5);         // [ 5 -> 10 ]
list.insertAtTail(20);        // [ 5 -> 10 -> 20 ]
list.insertAtTail(30);        // [ 5 -> 10 -> 20 -> 30 ]
list.insertAtPosition(2, 99); // [ 5 -> 10 -> 99 -> 20 -> 30 ]

list.print();
// Output: [ 5 -> 10 -> 99 -> 20 -> 30 ]
std::cout << list.getSize();  // 5` },
    { title: "Search & Delete", code: `list.searchInList(99);   // true
list.searchInList(999);  // false

list.deleteAtHead();       // removes 5
list.deleteAtTail();       // removes 30
list.deleteByValue(99);    // removes 99

list.print();
// Output: [ 10 -> 20 ]` },
    { title: "Exception Handling", code: `algosmith::LinkedList<int> emptyList;
try {
    emptyList.deleteAtHead();
} catch (const std::out_of_range& e) {
    std::cout << e.what();
    // deleteAtHead(): list is empty.
}` },
    { title: "Rule of Five", code: `algosmith::LinkedList<int> original;
original.insertAtTail(1);
original.insertAtTail(2);
original.insertAtTail(3);

algosmith::LinkedList<int> copied = original;           // deep copy
algosmith::LinkedList<int> moved  = std::move(original);// transfer

copied.print();   // [ 1 -> 2 -> 3 ]
moved.print();    // [ 1 -> 2 -> 3 ]
original.print(); // [ EMPTY ]` },
  ],
};

export const DLL_DATA = {
  id: "dll", title: "Doubly LinkedList", subtitle: "algosmith::DoublyLinkedList<T>",
  include: `#include <algosmith/DoublyLinkedList.hpp>\n// or pull everything at once:\n#include <algosmith/AlgoSmith.hpp>`,
  description: `A doubly-linked list extends the singly-linked concept by giving every node an additional prev pointer alongside next. This bidirectional linkage fundamentally changes what is possible: the list can be traversed in either direction, and — crucially — the tail node can be deleted in O(1) without walking the entire structure first.

In AlgoSmith's DoublyLinkedList, both head_ and tail_ pointers are maintained. insertAtHead and insertAtTail are both O(1). deleteAtTail is also O(1), a direct upgrade over the singly-linked version where tail deletion requires an O(n) walk. The printReverse() method, which has no equivalent in LinkedList<T>, traverses from tail_ back to head_ using prev pointers and prints the list in reverse order. All pointer rewiring during insertions and deletions handles both next and prev for every affected node, making the structure internally consistent at all times. The full Rule of Five is implemented with the copy-and-swap idiom for strong exception safety.`,
  complexity: [
    { method: "insertAtHead()",     time: "O(1)", space: "O(1)" },
    { method: "insertAtTail()",     time: "O(1)", space: "O(1)" },
    { method: "insertAtPosition()", time: "O(n)", space: "O(1)" },
    { method: "deleteAtHead()",     time: "O(1)", space: "O(1)" },
    { method: "deleteAtTail()",     time: "O(1)", space: "O(1)", note: "prev pointer — key upgrade!" },
    { method: "deleteByValue()",    time: "O(n)", space: "O(1)" },
    { method: "searchInList()",     time: "O(n)", space: "O(1)" },
    { method: "getSize()",          time: "O(1)", space: "O(1)" },
  ],
  methods: [
    { group: "Constructors / Rule of Five", items: [
      { sig: "DoublyLinkedList()",                              desc: "Default constructor. Creates an empty list.",                                     throws: null },
      { sig: "DoublyLinkedList(const DoublyLinkedList& other)", desc: "Copy constructor. Deep copies all nodes preserving order and both pointers.",      throws: null },
      { sig: "DoublyLinkedList(DoublyLinkedList&& other) noexcept", desc: "Move constructor. Transfers head_, tail_, size_ in O(1).",                    throws: null },
      { sig: "operator=(const DoublyLinkedList& other)",        desc: "Copy assignment via copy-and-swap idiom.",                                        throws: null },
      { sig: "operator=(DoublyLinkedList&& other) noexcept",    desc: "Move assignment.",                                                                throws: null },
      { sig: "~DoublyLinkedList()",                             desc: "Destructor. Frees all nodes (RAII).",                                             throws: null },
    ]},
    { group: "Modifiers", items: [
      { sig: "void insertAtHead(const T& value)",                    desc: "Inserts at front. Sets newNode->next = old head, old head->prev = newNode.",                                     throws: null },
      { sig: "void insertAtTail(const T& value)",                    desc: "Inserts at back in O(1). Sets newNode->prev = tail_, tail_->next = newNode.",                                    throws: null },
      { sig: "void insertAtPosition(std::size_t pos, const T& val)", desc: "Inserts at index pos, rewiring both next and prev of surrounding nodes.",                                        throws: null },
      { sig: "void deleteAtHead()",                                  desc: "Removes front node and sets new head's prev to nullptr.",                                                         throws: "std::out_of_range if list is empty" },
      { sig: "void deleteAtTail()",                                  desc: "O(1) tail deletion — uses tail_->prev directly. Core advantage over singly-linked list.",                        throws: "std::out_of_range if list is empty" },
      { sig: "void deleteByValue(const T& value)",                   desc: "Finds and unlinks first matching node. Cleanly patches both prev and next of neighbours.",                       throws: "std::out_of_range if empty or not found" },
    ]},
    { group: "Accessors", items: [
      { sig: "[[nodiscard]] bool isEmpty() const noexcept",                  desc: "Returns true if the list has no nodes.",                        throws: null },
      { sig: "[[nodiscard]] std::size_t getSize() const noexcept",           desc: "Returns node count in O(1).",                                  throws: null },
      { sig: "[[nodiscard]] bool searchInList(const T& val) const noexcept", desc: "Forward scan returning true if value exists.",                 throws: null },
    ]},
    { group: "Display", items: [
      { sig: "void print(std::ostream& os = std::cout) const",        desc: "Forward traversal: [ 1 <-> 2 <-> 3 ]",                                                       throws: null },
      { sig: "void printReverse(std::ostream& os = std::cout) const", desc: "Backward traversal from tail_ using prev pointers: [ 3 <-> 2 <-> 1 ]. Unique to DoublyLinkedList.", throws: null },
    ]},
  ],
  examples: [
    { title: "Bidirectional Print", code: `algosmith::DoublyLinkedList<int> list;
list.insertAtHead(10); list.insertAtHead(5);
list.insertAtTail(20); list.insertAtTail(30);
list.insertAtPosition(2, 99);

list.print();
// Output: [ 5 <-> 10 <-> 99 <-> 20 <-> 30 ]

list.printReverse();
// Output: [ 30 <-> 20 <-> 99 <-> 10 <-> 5 ]` },
    { title: "O(1) Tail Delete", code: `// Singly LinkedList: deleteAtTail() = O(n)
// Doubly LinkedList: deleteAtTail() = O(1) ← uses prev pointer

list.deleteAtTail();  // O(1) — no walk needed!
list.print();
// Output: [ 5 <-> 10 <-> 99 <-> 20 ]` },
    { title: "Exception Handling", code: `algosmith::DoublyLinkedList<int> empty;
try {
    empty.deleteAtTail();
} catch (const std::out_of_range& e) {
    std::cout << e.what();
    // deleteAtTail(): list is empty.
}` },
    { title: "Rule of Five", code: `algosmith::DoublyLinkedList<int> original;
original.insertAtTail(1);
original.insertAtTail(2);
original.insertAtTail(3);

algosmith::DoublyLinkedList<int> copied = original;
algosmith::DoublyLinkedList<int> moved  = std::move(original);

copied.print();   // [ 1 <-> 2 <-> 3 ]
moved.print();    // [ 1 <-> 2 <-> 3 ]
original.print(); // [ EMPTY ]` },
  ],
};

export const BST_DATA = {
  id: "bst", title: "Binary Search Tree", subtitle: "algosmith::BinarySearchTree<T>",
  include: `#include <algosmith/BinarySearchTree.hpp>\n// or pull everything at once:\n#include <algosmith/AlgoSmith.hpp>`,
  description: `A Binary Search Tree is a hierarchical data structure in which each node has at most two children — a left child and a right child. The BST property is always maintained: every value in a node's left subtree is strictly less than the node's value, and every value in its right subtree is strictly greater. This ordering makes search, insertion, and deletion all possible in O(log n) time on average, because each comparison eliminates half of the remaining tree.

AlgoSmith's BinarySearchTree<T> is a fully recursive, production-quality implementation. Duplicate values are silently ignored on insert. Removal handles all three classical cases: leaf nodes, nodes with one child, and nodes with two children — using the in-order successor (minimum of the right subtree) strategy for the two-child case. Four traversal modes are provided: in-order (always produces sorted output), pre-order (useful for serialization), post-order (safe for deletion), and level-order (BFS, reveals the tree's actual shape). The class also exposes getHeight(), findMin(), findMax(), and deleteTree(). The full Rule of Five is implemented with recursive clone() for deep copy and recursive clear() for safe destruction.`,
  complexity: [
    { method: "insert()",           time: "O(log n)", space: "O(log n)", note: "O(n) worst case (skewed)" },
    { method: "remove()",           time: "O(log n)", space: "O(log n)", note: "O(n) worst case" },
    { method: "search()",           time: "O(log n)", space: "O(1)",     note: "O(n) worst case" },
    { method: "findMin/findMax()",  time: "O(log n)", space: "O(1)" },
    { method: "getHeight()",        time: "O(n)",     space: "O(n)" },
    { method: "getSize()",          time: "O(1)",     space: "O(1)" },
    { method: "printInOrder()",     time: "O(n)",     space: "O(n)",     note: "sorted output" },
    { method: "printLevelOrder()",  time: "O(n)",     space: "O(n)",     note: "BFS via queue" },
  ],
  methods: [
    { group: "Constructors / Rule of Five", items: [
      { sig: "BinarySearchTree()",                              desc: "Default constructor. root_ = nullptr, size_ = 0.",                                            throws: null },
      { sig: "BinarySearchTree(const BinarySearchTree& other)", desc: "Copy constructor. Recursively clones the entire tree via the private clone() helper.",        throws: null },
      { sig: "BinarySearchTree(BinarySearchTree&& other) noexcept", desc: "Move constructor. Transfers root_ pointer in O(1).",                                     throws: null },
      { sig: "operator=(const BinarySearchTree& other)",        desc: "Copy assignment using copy-and-swap idiom.",                                                  throws: null },
      { sig: "operator=(BinarySearchTree&& other) noexcept",    desc: "Move assignment.",                                                                            throws: null },
      { sig: "~BinarySearchTree()",                             desc: "Destructor. Recursively deletes every node (RAII).",                                          throws: null },
    ]},
    { group: "Modifiers", items: [
      { sig: "void insert(const T& value)", desc: "Recursively finds the correct position and inserts. Silently ignores duplicates. Increments size_ only on actual insertion.", throws: null },
      { sig: "void remove(const T& value)", desc: "Handles 3 cases: (1) leaf — simply delete, (2) one child — replace with child, (3) two children — replace value with in-order successor then delete successor.", throws: "std::out_of_range if value not found" },
      { sig: "void deleteTree()",           desc: "Recursively frees all nodes. Tree remains valid and empty (size_ = 0, root_ = nullptr).",                                    throws: null },
    ]},
    { group: "Accessors", items: [
      { sig: "[[nodiscard]] bool search(const T& val) const noexcept", desc: "Recursive BST search. Returns true if value exists.",                      throws: null },
      { sig: "[[nodiscard]] T findMin() const",                        desc: "Returns leftmost node's value — the minimum in the BST.",                  throws: "std::out_of_range if tree is empty" },
      { sig: "[[nodiscard]] T findMax() const",                        desc: "Returns rightmost node's value — the maximum in the BST.",                 throws: "std::out_of_range if tree is empty" },
      { sig: "[[nodiscard]] bool isEmpty() const noexcept",            desc: "Returns true if root_ is nullptr.",                                        throws: null },
      { sig: "[[nodiscard]] std::size_t getSize() const noexcept",     desc: "Returns total node count in O(1). Tracked by insert/remove.",              throws: null },
      { sig: "[[nodiscard]] std::size_t getHeight() const noexcept",   desc: "Recursively computes tree height: 1 + max(height(left), height(right)).",  throws: null },
    ]},
    { group: "Traversals", items: [
      { sig: "void printInOrder(std::ostream& os = std::cout) const",    desc: "Left → Root → Right. Always produces sorted output. Most commonly used traversal.",       throws: null },
      { sig: "void printPreOrder(std::ostream& os = std::cout) const",   desc: "Root → Left → Right. Useful for serializing/copying the tree structure.",                 throws: null },
      { sig: "void printPostOrder(std::ostream& os = std::cout) const",  desc: "Left → Right → Root. Useful for safely deleting the tree bottom-up.",                    throws: null },
      { sig: "void printLevelOrder(std::ostream& os = std::cout) const", desc: "BFS level-by-level using std::queue. Reveals the tree's actual structural shape.",        throws: null },
    ]},
  ],
  examples: [
    { title: "Insert & Traversals", code: `algosmith::BinarySearchTree<int> bst;
//         50
//        /  \\
//       30   70
//      / \\  / \\
//     20 40 60 80

bst.insert(50); bst.insert(30); bst.insert(70);
bst.insert(20); bst.insert(40); bst.insert(60); bst.insert(80);
bst.insert(50); // duplicate → silently ignored

bst.printInOrder();    // [ 20 30 40 50 60 70 80 ]
bst.printPreOrder();   // [ 50 30 20 40 70 60 80 ]
bst.printPostOrder();  // [ 20 40 30 60 80 70 50 ]
bst.printLevelOrder(); // [ 50 30 70 20 40 60 80 ]` },
    { title: "Search, Min, Max & Height", code: `bst.search(40);   // true
bst.search(999);  // false
bst.findMin();    // 20
bst.findMax();    // 80
bst.getSize();    // 7
bst.getHeight();  // 3` },
    { title: "Remove — All 3 Cases", code: `bst.remove(80);           // Case 1: leaf node
bst.printInOrder();       // [ 20 30 40 50 60 70 ]

bst.remove(20);           // Case 2: one-child
bst.remove(30);
bst.printInOrder();       // [ 40 50 60 70 ]

bst.remove(50);           // Case 3: two-children (successor = 60)
bst.printInOrder();       // [ 40 60 70 ]` },
    { title: "Exception Handling", code: `try { bst.remove(999); }
catch (const std::out_of_range& e) {
    // BinarySearchTree::remove: value not found.
}

algosmith::BinarySearchTree<int> empty;
try { empty.findMin(); }
catch (const std::out_of_range& e) {
    // BinarySearchTree::findMin: tree is empty.
}` },
    { title: "Rule of Five", code: `algosmith::BinarySearchTree<int> original;
original.insert(10); original.insert(5); original.insert(15);

algosmith::BinarySearchTree<int> copied = original; // recursive clone
algosmith::BinarySearchTree<int> moved  = std::move(original);

copied.printInOrder();   // [ 5 10 15 ]
moved.printInOrder();    // [ 5 10 15 ]
original.printInOrder(); // [ EMPTY ]` },
  ],
};

export const DS_PAGES = { sll: SLL_DATA, dll: DLL_DATA, bst: BST_DATA };
