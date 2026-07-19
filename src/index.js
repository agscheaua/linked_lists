class LinkedList {
  constructor() {
    this.head = undefined;
  };
};

class Node {
  constructor(value = null, next = null) {
    this.value = value;
    this.next = next;
  };
};

const myLinkedList = new LinkedList();
const tempNode = new Node("alex", new Node("george", new Node("scheaua",)));

myLinkedList.head = tempNode;

console.log(myLinkedList);




