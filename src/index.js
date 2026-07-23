class Node {
  constructor(value = null, next = null) {
    this.value = value;
    this.next = next; 
  };
};

class LinkedList {
  constructor() {
    this.head = undefined;
    this.headOfTheList = undefined;
    this.tailOfTheList = undefined;
    this.listSize = 0;
  };

  append(value) {
    let tempListNode = this.head;
    if (tempListNode === undefined) {
      this.head = new Node(value);

      this.headOfTheList = this.head;
      this.tailOfTheList = this.head;
      this.listSize += 1;
    } else {
      while(tempListNode.next !== null) {
        tempListNode = tempListNode.next;
      }; 
      tempListNode.next = new Node(value);

      this.tailOfTheList = tempListNode.next;
      this.listSize += 1;
    };
  };

  prepend(value) {
    let tempListNode = this.head;
    if (tempListNode === undefined) {
      this.head = new Node(value);

      this.headOfTheList = this.head;
      this.tailOfTheList = this.head;
      this.listSize += 1;
    } else {
      let currentFirstNode = tempListNode;
      const newFirstNode = new Node(value, currentFirstNode);
      this.head = newFirstNode;

      this.headOfTheList = this.head;
      this.listSize += 1;
    };
  };

  size() {
    return this.listSize;
  };

  head() {
    return this.headOfTheList.value;
  };

  tail () {
    return this.tailOfTheList.value;
  };

  at(index) {
    if (index >= this.listSize || index < 0) {
      return undefined;
    } else {
      let tempListNode = this.head;
      for (let i = 0; i < index; i++) {
        tempListNode = tempListNode.next;
      };
      return tempListNode.value;
    };
  };

  pop() {
    let tempListNode = this.head;
    if (this.headOfTheList === undefined) {
      return undefined;
    } else {
      let currentFirstNode = tempListNode;
      let futureFirstNode = tempListNode.next;
      this.head = futureFirstNode;
      this.listSize -= 1;
      this.headOfTheList = this.head
      return currentFirstNode.value;
    };
  };

  contains(value) {
    let tempListNode = this.head;
    for (let i = 0; i < this.listSize; i++) {
      if (tempListNode.value === value) {
        return true;
      };
      tempListNode = tempListNode.next;
    };
    return false;
  };

  findIndex(value) {
    let tempListNode = this.head;
    for (let i = 0; i < this.listSize; i++) {
      if (tempListNode.value === value) {
        return i;
      };
      tempListNode = tempListNode.next;
    };
    return -1;
  };

  toString() {
    let tempListNode = this.head;
    let valuesOfTheList = [];
    if (tempListNode === undefined) {
      return "";
    } else {
      for (let i = 0; i < this.listSize; i++) {
        valuesOfTheList.push(tempListNode.value);
        tempListNode = tempListNode.next;
      };
      return valuesOfTheList;
    };
  };

  insertAt(index, ...values) {
    if (index >= this.listSize || index < 0) {
      throw new RangeError("The index is out of range.");
    };  

    const newValuesToBeInserted = [...values];

    if (index === 0) {
      for (let i = newValuesToBeInserted.length - 1; i >= 0; i--) {
        this.prepend(newValuesToBeInserted[i]);
      };
      return;
    };

    if (index === this.listSize - 1) {
      for (let i = 0; i < newValuesToBeInserted.length; i++) {
        this.append(newValuesToBeInserted[i]);
      };
      return;
    }; 

    let nodeOfListTillIndex = this.head;
    for (let i = 1; i < index; i++) {
      nodeOfListTillIndex = nodeOfListTillIndex.next;
    };
    const nextNodeAfterIndex = nodeOfListTillIndex.next;

    let firstPartOfNewList = nodeOfListTillIndex;
    let lastPartOfNewList = nextNodeAfterIndex;

    for (let i = 0; i < newValuesToBeInserted.length; i++) {
      firstPartOfNewList.next = new Node (newValuesToBeInserted[i]);
      firstPartOfNewList = firstPartOfNewList.next;
      this.listSize += 1;
    };
    firstPartOfNewList.next = lastPartOfNewList;
    console.log(nodeOfListTillIndex);
  };

  removeAt(index) {
    if (index >= this.listSize || index < 0) {
      throw new RangeError("The index is out of range.");
    };

    if (index === 0) {
      const futureFirstNode = this.head.next;
      this.head = futureFirstNode;
      this.headOfTheList = this.head;
      this.listSize -= 1;
    };

    if (index === this.listSize - 1) {
      let tempListNode = this.head;
      while (tempListNode.next.next !== null) {
        tempListNode = tempListNode.next;
      };
      tempListNode.next = null;
      this.tailOfTheList = tempListNode.value;
      this.listSize -= 1;
    };

    if (index >= 0 && index < this.listSize - 1) {
      let nodeBeforeTheDeletedOne = this.head;
      for (let i = 1; i < index; i++) {
        nodeBeforeTheDeletedOne = nodeBeforeTheDeletedOne.next;
      };
      let nodeAfterTheDeletedOne = nodeBeforeTheDeletedOne.next.next;
      nodeBeforeTheDeletedOne.next = nodeAfterTheDeletedOne;
      this.listSize -= 1;
    };  
  };

};

const myLinkedList = new LinkedList();

myLinkedList.append("alex");
myLinkedList.append("george");
myLinkedList.append("scheaua");
myLinkedList.append("sam");
myLinkedList.prepend("erik");
console.log(myLinkedList.at(5));
console.log(myLinkedList.pop());
console.log(myLinkedList.contains("erik"));
console.log(myLinkedList.findIndex("alex"));
console.log(myLinkedList.toString());
myLinkedList.insertAt(0, "alex1", "alex2");
myLinkedList.insertAt(5, "eishenhower", "rosenberg");
myLinkedList.insertAt(3, "middleInsert", "middleInsert2");
myLinkedList.removeAt(9);
myLinkedList.removeAt(3);


console.log(myLinkedList);
