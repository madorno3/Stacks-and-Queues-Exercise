/** Node: node for a queue. */

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

/** Queue: chained-together nodes where you can
 *  remove from the front or add to the back. */

class Queue {
  constructor() {
    this.first = null;
    this.last = null;
    this.length = 0;
  }

  /** enqueue(val): add new value to end of the queue. Returns undefined. */

  enqueue(val) {
    const newNode = new Node(val);
    if(this.length === 0){
      this.first = newNode;
      this.last = newNode;
    } else {
      this.last.next = newNode;
      this.last = newNode;
    }
    return ++this.length;

  }

  /** dequeue(): remove the node from the start of the queue
   * and return its value. Should throw an error if the queue is empty. */

  dequeue() {
    const oldFirstNode = this.first;
    if(this.length === 0){
      return undefined;
    }

    if(this. length === 1){
      this.first = null;
      this.last = null;
    } else {
      const newFirstNode = this.first.next;
      this.first = newFirstNode;
    }
    this.length--;
    return oldFirstNode;

  }

  /** peek(): return the value of the first node in the queue. */

  peek() {
    if (this.first === null) return undefined;
    return this.first.val;

  }

  /** isEmpty(): return true if the queue is empty, otherwise false */

  isEmpty() {
    return this.length === 0;
  }
}

module.exports = Queue;

