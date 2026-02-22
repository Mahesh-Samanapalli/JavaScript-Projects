/**
 * Creates a Virtual DOM element (V-Node).
 * @param {string} type - The type of the HTML element (e.g., 'div', 'h1', 'button').
 * @param {Object} props - An object containing attributes and properties for the element (e.g., { id: 'my-id', className: 'my-class' }).
 * @param {...(string|Object)} children - Child elements, which can be strings (text nodes) or other V-Nodes.
 * @returns {Object} A V-Node object.
 */
export function createElement(type, props = {}, ...children) {
    return {
        type,
        props: {
            ...props,
            children: children.flat() // Flatten children array for simpler processing
        }
    };
}

/**
 * Mounts a V-Node tree onto a real DOM container.
 * Recursively creates real DOM elements from V-Nodes.
 * Stores a reference to the real DOM element on the V-Node itself (vNode.dom).
 * @param {Object} vNode - The V-Node tree to mount.
 * @param {HTMLElement} container - The real DOM element to append to.
 * @returns {HTMLElement} The created real DOM element.
 */
export function mount(vNode, container) {
    const el = document.createElement(vNode.type);
    vNode.dom = el; // Store reference to the real DOM element

    // Apply props (attributes, event listeners etc.)
    for (const key in vNode.props) {
        if (key === 'children') {
            vNode.props.children.forEach(child => {
                if (typeof child === 'string' || typeof child === 'number') {
                    el.appendChild(document.createTextNode(child));
                } else if (typeof child === 'object' && child !== null) {
                    mount(child, el); // Recursively mount child V-Nodes
                }
            });
        } else if (key.startsWith('on') && typeof vNode.props[key] === 'function') {
            // Basic event handling (e.g., onClick -> click)
            const eventType = key.toLowerCase().substring(2);
            el.addEventListener(eventType, vNode.props[key]);
        } else {
            // Regular attributes
            el.setAttribute(key, vNode.props[key]);
        }
    }

    container.appendChild(el);
    return el;
}

/**
 * Base Component class for our mini-framework.
 * Components manage their own state and render their UI declaratively.
 */
export class Component {
    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.dom = null; // Reference to the actual DOM element for this component
        this.prevVNode = null; // Stored previous V-Node for diffing
    }

    /**
     * Abstract method: should be implemented by subclasses to return a V-Node tree.
     * @returns {Object} A V-Node object representing the component's UI.
     */
    render() {
        throw new Error('render() method must be implemented by subclasses');
    }

    /**
     * Updates the component's state and triggers a re-render.
     * This is where our simplified change detection will kick in.
     * @param {Object} newState - The new state to merge with the current state.
     */
    setState(newState) {
        this.state = { ...this.state, ...newState };
        // In a real framework, this would trigger a more sophisticated diffing/patching process.
        // For now, we'll implement a basic re-mount for demonstration.
        console.warn("setState called, but patch() not yet fully implemented. Re-mounting for now.");
        if (this.dom && this.prevVNode) {
            const parent = this.dom.parentNode;
            if (parent) {
                parent.removeChild(this.dom);
                this.prevVNode = this.render(); // Generate new V-Node from updated state
                mount(this.prevVNode, parent);
                this.dom = this.prevVNode.dom; // Update component's DOM reference
            }
        }
    }

    // Method to initialize the component and mount its initial render
    _mount(container) {
        this.prevVNode = this.render();
        this.dom = mount(this.prevVNode, container);
        return this.dom;
    }
}

// --- Example Usage: A Simple Counter Component ---

class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    }

    decrement = () => {
        this.setState({ count: this.state.count - 1 });
    }

    render() {
        return createElement(
            'div',
            null,
            createElement('h2', null, `Count: ${this.state.count}`),
            createElement('button', { onClick: this.decrement }, 'Decrement'),
            createElement('button', { onClick: this.increment }, 'Increment')
        );
    }
}

// --- Application Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    const appRoot = document.getElementById('app-root');
    const counterComponent = new Counter();
    counterComponent._mount(appRoot);
});
