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
                <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
                    <p className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-4 text-rose-700 font-semibold text-base shadow-sm">
                        Something went wrong. Please try again.
                    </p>
                </div>
            )
        }
        return this.props.children 
    }
}

export default ErrorBoundary