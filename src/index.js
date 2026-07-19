class LinkedList {
  constructor() {
    this.head = undefined;
    this.tailOfTheList;
  };

  append(value) {
    let tempListNode = this.head;
    if (tempListNode === undefined) {
      this.head = new Node(value);

      this.tailOfTheList = this.head.value;
    } else {
      while(tempListNode.next !== null) {
        tempListNode = tempListNode.next;
      }; 
      tempListNode.next = new Node(value);

      this.tailOfTheList = tempListNode.next.value;
    };
  };

  prepend(value, next) {
    
  }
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

console.log(myLinkedList.tailOfTheList);

console.log(myLinkedList);



