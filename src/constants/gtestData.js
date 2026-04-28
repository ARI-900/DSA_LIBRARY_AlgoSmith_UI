// File: src/constants/gtestData.js

export const SUITES = [
  {
    name: "LinkedListTest", count: 28, time: "4.51",
    tests: [
      "DefaultConstructorIsEmpty","InsertAtHeadSingleElement","InsertAtHeadMultiple",
      "InsertAtTailSingleElement","InsertAtTailMultiple","InsertAtPositionMiddle",
      "InsertAtPositionZeroActsAsHead","InsertAtPositionBeyondSizeActsAsTail",
      "DeleteAtHeadReducesSize","DeleteAtHeadOnEmptyThrows","DeleteAtHeadSingleElementLeavesEmpty",
      "DeleteAtTailReducesSize","DeleteAtTailOnEmptyThrows","DeleteAtTailSingleElementLeavesEmpty",
      "DeleteByValueRemovesMiddleElement","DeleteByValueRemovesHead","DeleteByValueRemovesTail",
      "DeleteByValueNotFoundThrows","DeleteByValueOnEmptyThrows","SearchFindsExistingElement",
      "SearchMissesAbsentElement","SearchOnEmptyListReturnsFalse","CopyConstructorDeepCopies",
      "CopyAssignmentDeepCopies","MoveConstructorTransfersOwnership","MoveAssignmentTransfersOwnership",
      "WorksWithDoubleType","WorksWithStringType",
    ],
  },
  {
    name: "DoublyLinkedListTest", count: 30, time: "12.84",
    tests: [
      "DefaultConstructorIsEmpty","InsertAtHeadSingleElement","InsertAtHeadMultiple",
      "InsertAtTailSingleElement","InsertAtTailMultiple","InsertAtPositionMiddle",
      "InsertAtPositionZeroActsAsHead","InsertAtPositionBeyondSizeActsAsTail",
      "DeleteAtHeadReducesSize","DeleteAtHeadOnEmptyThrows","DeleteAtHeadSingleElementLeavesEmpty",
      "DeleteAtHeadFixesPrevPointer","DeleteAtTailReducesSize","DeleteAtTailOnEmptyThrows",
      "DeleteAtTailSingleElementLeavesEmpty","DeleteAtTailIsO1ViaPrevPointer",
      "DeleteByValueRemovesMiddleElement","DeleteByValueRemovesHead","DeleteByValueRemovesTail",
      "DeleteByValueNotFoundThrows","DeleteByValueOnEmptyThrows","SearchFindsExistingElement",
      "SearchMissesAbsentElement","SearchOnEmptyListReturnsFalse","CopyConstructorDeepCopies",
      "CopyAssignmentDeepCopies","MoveConstructorTransfersOwnership","MoveAssignmentTransfersOwnership",
      "WorksWithDoubleType","WorksWithStringType",
    ],
  },
  {
    name: "BSTTest", count: 35, time: "21.17",
    tests: [
      "DefaultConstructorIsEmpty","InsertSingleElement","InsertMultipleElements","InsertDuplicateIsIgnored",
      "RemoveLeafNode","RemoveNodeWithOneChild","RemoveNodeWithTwoChildren","RemoveRoot",
      "RemoveOnlyElement","RemoveNotFoundThrows","RemoveFromEmptyThrows",
      "SearchFindsExistingElement","SearchMissesAbsentElement","SearchOnEmptyReturnsFalse",
      "FindMinReturnsSmallest","FindMaxReturnsLargest","FindMinOnEmptyThrows","FindMaxOnEmptyThrows",
      "FindMinMaxSingleElement","HeightOfEmptyTreeIsZero","HeightOfSingleNodeIsOne",
      "HeightOfBalancedTree","DeleteTreeMakesEmpty","DeleteTreeThenReinsert",
      "InOrderProducesSortedOutput","PreOrderOutput","PostOrderOutput","LevelOrderOutput",
      "TraversalOnEmptyTree","CopyConstructorDeepCopies","CopyAssignmentDeepCopies",
      "MoveConstructorTransfersOwnership","MoveAssignmentTransfersOwnership",
      "WorksWithDoubleType","WorksWithStringType",
    ],
  },
];
