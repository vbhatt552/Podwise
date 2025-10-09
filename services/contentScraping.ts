import {extract} from "@extractus/article-extractor";
import {convert} from "html-to-text"
export const scrapedContent = async(url: string)=>{
    try{
        const article = await extract(url);
        //console.log(article);
        if (!article || !article.content) {
            throw new Error("Failed to extract article content");
          }
          
        
          const cleanText = await convert(article.content);
       // console.log(cleanText);
     const limitedText = cleanText.slice(0, 8000);
       // console.log(limitedText);
        return limitedText;
    //return cleanText;
    }catch(e){
        console.error("Error scraping content:", e);
        throw new Error("Failed to scrape content");
    }
};