import {useState} from "react"
import {Textarea} from "@/components/UI/textarea"
import {Button} from "@/components/UI/button"
import API from "@/services/api"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
const AIChat=()=>{
    const [prompt,setPrompt]=useState("")
    const [answer,setAnswer]=useState("")
    const [isSubmitting,setIsSubmitting]=useState(false)

    const handleSubmit=async(e)=>{
        e.preventDefault()
        if(!prompt.trim() || isSubmitting) return
        setIsSubmitting(true)
        try {
            setAnswer("")
            const response=await API.post("/ai/ask",{prompt})
            setAnswer(response.data.answer)

        }catch (error) {
            setAnswer(error.response?.data?.message || error.message || "AI request failed")
        } finally {
            setIsSubmitting(false)
        }
    }
    return (
        <div>
            <h1>AI assistant</h1>
            <form onSubmit={handleSubmit}>
                <Textarea rows={4} value={prompt} onChange={(e)=>setPrompt(e.target.value)}/>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Thinking..." : "Ask AI"}
                </Button>
            </form>
            {answer && (
                <>
                <h1>AI response</h1>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>

                </>
            )}


        </div>
    )
}
export default AIChat