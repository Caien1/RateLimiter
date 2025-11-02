class RateLimiter {
    
    constructor(limit,windowMs) {
        this.limit = limit;
        this.windowMs= windowMs;
        this.map = new Map();
    }

    allowRequests(userId){
        let now = Date.now()
        if(!this.map.has(userId)){
            let emptyTimeStamps = [];
            emptyTimeStamps.push(now);
            this.map.set(userId,emptyTimeStamps);
            return true;
        }else{
            let timeStamps = this.map.get(userId);
            let windowStart = now - this.windowMs;
            timeStamps=timeStamps.filter((timestamp)=>timestamp>=windowStart);
            this.map.set(userId,timeStamps)
            if(timeStamps.length<this.limit){
                
                timeStamps.push(now);
                this.map.set(userId,timeStamps)

                return true ;
            }


            

        }
        return false;
    }
}    
                
                