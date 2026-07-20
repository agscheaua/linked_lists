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

      this.headOfTheList = this.head.value;
      this.tailOfTheList = this.head.value;
      this.listSize += 1;
    } else {
      while(tempListNode.next !== null) {
        tempListNode = tempListNode.next;
      }; 
      tempListNode.next = new Node(value);

      this.tailOfTheList = tempListNode.next.value;
      this.listSize += 1;
    };
  };

  prepend(value) {
    let tempListNode = this.head;
    if (tempListNode === undefined) {
      this.head = new Node(value);

      this.headOfTheList = this.head.value;
      this.tailOfTheList = this.head.value;
      this.listSize += 1;
    } else {
      let currentFirstNode = tempListNode;
      const newFirstNode = new Node(value, currentFirstNode);
      this.head = newFirstNode;

      this.headOfTheList = this.head.value;
      this.listSize += 1;
    };
  };

  size() {
    return this.listSize;
  };

  head() {
    return this.headOfTheList;
  };

  tail () {
    return this.tailOfTheList;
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
      this.headOfTheList = this.head.value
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
      throw new RangeError("The index is out of range");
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

    let nodesOfListTillIndex = this.head;
    for (let i = 1; i < index; i++) {
      nodesOfListTillIndex = nodesOfListTillIndex.next;
    };
    console.log(nodesOfListTillIndex);
  };

};

class Node {
  constructor(value = null, next = null) {
    this.value = value;
    this.next = next; 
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
myLinkedList.insertAt(0, "alex2", "alex3");
myLinkedList.insertAt(5, "eishenhower", "rosenberg");
myLinkedList.insertAt(3, "2");


console.log(myLinkedList);

