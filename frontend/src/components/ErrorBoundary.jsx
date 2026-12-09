import { Component } from "react";

class ErrorBoundary extends Component{
    state = {hasError:false}

    static getDerivedStateFromError(){
        return{hasError:true}
    }
    componentDidCatch(error){
        console.error(error)
    }
    render(){
        if(this.state.hasError){
            return (
                <div className="flex-1 p-6">
                    <p className="text-red-600 font-semibold text-lg">Something went wrong. Please try again.</p>
                </div>
            )
        }
        return this.props.children 
    }
}

export default ErrorBoundary