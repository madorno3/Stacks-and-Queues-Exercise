/** Node: node for a stack. */

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}

/** Stack: chained-together nodes where you can
 *  remove from the top or add to the top. */

class Stack {
  constructor() {
    this.top = null;
    this.bottom = null;
    this.length = 0;
  }

  /** push(val): add new value to end of the stack. Returns undefined. */

  push(val) {
    const newNode = new Node(val);
    if(this.length === 0){
      this.top = newNode;
      this.bottom = newNode;
    } else {
      this.top.next = newNode;
      newNode.prev = this.top;
      this.top = newNode;
    }
    return ++this.length;

  }

  /** pop(): remove the node from the top of the stack
   * and return its value. Should throw an error if the stack is empty. */

  pop() {
    const poppedNode = this.top;
    if(this.length === 0){
      return undefined;
  }

  if(this.length === 1){
    this.top=null;
    this.bottom = null;
  } else {
    const newTopNode = this.top.prev;
    newTopNode.next = null;
    this.top=newTopNode;

  }
  this.length--;
  return poppedNode;
}

  /** peek(): return the value of the first node in the stack. */

  peek() {
    if (this.top === null) return undefined;
    return this.top.val;

  }

  /** isEmpty(): return true if the stack is empty, otherwise false */

  isEmpty() {
    return this.length === 0;

  }
}

module.exports = Stack;
