import { Stage } from './types';

export const stages: Stage[] = [
 { title:'The Land of Foundations', guide:'Every enduring home begins with a clear foundation. Let us understand where your vision stands today.', questions:[
  {id:'projectType',label:'What are you planning?',type:'single',required:true,options:['Build a new independent home','Design interiors for a new home/apartment','Renovate my existing home','Build or renovate a commercial space','I am still exploring']},
  {id:'propertyStatus',label:'What is the current status of your property?',type:'single',required:true,options:['I own land and it is ready for construction','I own land; approvals or preparation are pending','I am looking to buy land','I already own the home/apartment','I have not decided yet']},
  {id:'location',label:'Where is the project located?',type:'location',required:true},
  {id:'facing',label:'What is the facing/direction of your plot or home?',type:'single',required:true,options:['North-facing','East-facing','South-facing','West-facing','Corner plot / multiple road-facing sides','I am not sure']},
  {id:'vastu',label:'Do you have any Vastu preferences or requirements?',type:'single',required:true,options:['Yes, Vastu is very important','I prefer Vastu where practical','No specific preference','I would like guidance']},
  {id:'propertySize',label:'What is the approximate property size?',type:'single',required:true,options:['Under 1,000 sq. ft.','1,000–2,000 sq. ft.','2,000–3,500 sq. ft.','Above 3,500 sq. ft.','I am not sure yet']},
  {id:'timeline',label:'When would you ideally like to begin?',type:'single',required:true,options:['Immediately','Within 1–3 months','Within 3–6 months','More than 6 months from now','I am only researching right now']},
  {id:'decisionMakers',label:'Who will be involved in the final decision?',type:'single',required:true,options:['Me','Me and my spouse','My family','Business partners','Other']},
  {id:'nextStep',label:'How would you prefer to take the next step?',type:'single',required:true,options:['WhatsApp conversation','Phone call','Video consultation','Site visit','Send me the Home Vision Pack first']}
 ]},
 { title:'The Courtyard of Living', guide:'A home is shaped by the lives it protects. Tell the Royal Architect who will gather within these walls.', questions:[
  {id:'household',label:'Who will live in this home?',type:'multi',required:true,options:['Couple','Children','Parents or elders','Extended family','Pets','Frequent overnight guests']},
  {id:'dailyLife',label:'What does daily life in your home look like?',type:'multi',required:true,max:3,options:['Working from home',"Children's study and play",'Cooking often','Hosting friends and family','Quiet/private living','Prayer and reflection','Fitness or wellness at home']},
  {id:'essentialSpaces',label:'Which spaces are essential?',type:'multi',required:true,max:4,options:['Home office','Pooja room','Large/modular kitchen','Dining area','Balcony, garden, or terrace','Extra storage','Utility/laundry area','Guest bedroom','Parking','Entertainment or media room']},
  {id:'accessibility',label:'Do you need any accessibility or future-ready features?',type:'multi',required:true,options:['Ground-floor bedroom','Elder-friendly bathroom','Fewer steps / lift provision','Wheelchair-friendly movement','Child-safe design','No special requirement']},
  {id:'privacy',label:'What is your preferred level of privacy?',type:'single',required:true,options:['Open and connected spaces','Balanced open and private spaces','Clearly separate private rooms','Not sure; I need guidance']},
  {id:'nonNegotiables',label:'What are your three non-negotiables?',type:'text',helper:'For example: a peaceful pooja room, a large kitchen, and a safe room for my parents.'}
 ]},
 {title:'The Gallery of Styles',guide:'Stone, light, colour, and craft reveal the soul of a home. Which vision calls to you?',questions:[
  {id:'mood',label:'Which mood feels most like your home?',type:'single',required:true,options:['Warm and earthy','Bright and airy','Calm and minimal','Bold and luxurious','Traditional and rich','I want guidance']},
  {id:'designLanguage',label:'Which design language do you prefer?',type:'single',required:true,options:['Traditional Indian','Contemporary','Modern minimal','Tropical/natural','Classic luxury','A blend of traditional and contemporary']},
  {id:'materials',label:'Choose up to 3 materials or details you love.',type:'multi',required:true,max:3,options:['Natural wood','Stone textures','Jaali or crafted Indian patterns','Exposed brick','Marble','Metal and glass','Indoor greenery','Statement lighting']},
  {id:'colours',label:'Which colour direction do you prefer?',type:'single',required:true,options:['Warm neutrals: beige, sand, terracotta','Light neutrals: white, cream, grey','Earthy and natural greens/browns','Rich and bold colours','Mostly neutral with accent colours','I am not sure']},
  {id:'features',label:'Which features would you like to include?',type:'multi',options:['Courtyard','Double-height living space','Large windows/natural light','Traditional entrance or veranda','Open kitchen','Smart-home features','Green terrace or balcony','None specifically']},
  {id:'inspiration',label:'Upload inspiration images',type:'upload',helper:'Optional. Up to 5 JPG, PNG, or WEBP images (10 MB each).'},
  {id:'avoid',label:'What do you definitely not want?',type:'text',helper:'For example: no glossy marble, no dark rooms, and no fully open kitchen.'}
 ]},
 {title:'The Treasury of Budget',guide:'A wise kingdom gives each dream its proper place. Let us balance aspiration, time, and treasure.',questions:[
  {id:'scope',label:'What is the project scope?',type:'single',required:true,options:['New home construction','Full home interiors','Renovation','One or more specific rooms','Commercial space','Still exploring']},
  {id:'budget',label:'What budget range feels comfortable?',type:'single',required:true,options:['Under ₹25 lakh','₹25–50 lakh','₹50 lakh–₹1 crore','Above ₹1 crore','I need help understanding the budget']},
  {id:'priority',label:'What matters most to you?',type:'single',required:true,options:['Best quality and materials','Complete the project quickly','Stay strictly within budget','Balance quality, time, and cost']},
  {id:'featurePriority',label:'How would you prioritise the features you selected?',type:'priority',required:true,helper:'Mark at least one essential now or important if possible.'},
  {id:'funding',label:'How are you planning to fund the project?',type:'single',required:true,options:['Self-funded','Home/construction loan approved','Loan planned or under process','Combination of savings and loan','I am not sure yet']},
  {id:'success',label:'What would make this project feel successful?',type:'text',helper:'For example: a practical home for our parents and children without exceeding our budget.'}
 ]},
];
