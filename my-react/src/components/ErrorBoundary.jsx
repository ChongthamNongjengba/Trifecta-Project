import { Component } from "react";
import { AlertTriangle } from "lucide-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-white p-8 rounded-xl text-center">
          <AlertTriangle size={40} className="text-red-500" />

          <h2>Something went wrong</h2>

          <p className="text-gray-500">
            Please try reloading the page.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="bg-green-700 text-white px-4 py-3
                       rounded-lg border-0 cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;