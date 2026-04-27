import { Injectable } from '@angular/core';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);
// import { PnpService } from 'src/services/pnp.service';
Chart.defaults.plugins.title.display = true;
Chart.defaults.plugins.title.position = 'top';
Chart.defaults.plugins.legend.display = false;
Chart.defaults.datasets.pie.hoverOffset = 4;
Chart.defaults.font.size = 10;

@Injectable({
  providedIn: 'root'
})
export class ChartService {

  constructor() {}

  backgroundColor = ['#00429d', '#93003a', '#a1a185', '#4771b2', '#73a2c6', '#a5d5d8', '#ffbcaf', '#f4777f', '#cf3759'];


  hubQueueCharts(ConnectItems:any) {
    const industrySet = new Set();
    ConnectItems.forEach((item:any) => industrySet.add(item.Category));
    const industry = [...industrySet];
    this.initBarChart(industry,this.itemsCount(industry,'Category',false,ConnectItems),'AvgAgingByStatus','Avg Aging By Status');

    const queuesSet = new Set();
    ConnectItems.forEach((item:any) => queuesSet.add(item.Queue));
    const queues = [...queuesSet];
    this.initBarChart(queues,this.itemsCount(queues,'Queue',false,ConnectItems),'OpenRequestsByQueue','Open Requests By Queue');
  }



  portfolioCharts(portfolioItems:any){
  const industrySet = new Set();
  portfolioItems.forEach((item:any) => industrySet.add(item.Industry));
  const industry = [...industrySet];
  this.initBarChart(industry,this.itemsCount(industry,'Industry',false,portfolioItems),'VolumeByIndustry','Volume By Industry');
  this.initBarChart(industry,this.itemsTotal(industry,'Industry',false,portfolioItems),'InitialTCVByIndustry','Initial TCV By Industry');
  
  const leadCCMSet = new Set();
  portfolioItems.forEach((item:any) => leadCCMSet.add(item.LeadCCM?.Title));
  const leadCCM = [...leadCCMSet];
  this.initBarChart(leadCCM,this.itemsCount(leadCCM,'LeadCCM',true,portfolioItems),'VolumeByLeadCCM','Volume By LeadCCM');
  this.initBarChart(leadCCM,this.itemsTotal(leadCCM,'LeadCCM',true,portfolioItems),'InitialTCVByLeadCCM','Initial TCV By LeadCCM');

  const regionSet = new Set();
  portfolioItems.forEach((item:any) => regionSet.add(item.LeadRegion));
  const region = [...regionSet];
  this.initBarChart(region,this.itemsCount(region,'LeadRegion',false,portfolioItems),'VolumeByRegion','Volume By Region');
  this.initBarChart(region,this.itemsTotal(region,'LeadRegion',false,portfolioItems),'InitialTCVByRegion','Initial TCV By Region');

  var monthName = new Array("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");  
  const Rolling12Months = [];
  const Rolling12MonthsNumber = [];
  const currentMonth = new Date().getMonth();

  for (let i = 0; i <= 11; i++) {
    const month = (currentMonth - i + 12) % 12;
    Rolling12Months.push(monthName[month]);
    Rolling12MonthsNumber.push({ Month: month + 1, Year: new Date().getFullYear() });
  }


  const Rolling12MonthsReverse = Rolling12Months.reverse();
  var Rolling12MonthsNumberReverse = Rolling12MonthsNumber.reverse();
  
  const accountTypes = ['Strategic','Critical','High Risk','Enterprise','Peripheral'];
  let volume:any = {};
  let TCV:any = {};
  
  accountTypes.forEach(item => {
    const key = item.replace(/\s/g, "");
    volume[key]=[];
    TCV[key]=[];

    Rolling12MonthsNumberReverse.forEach(i =>{
      const lastDay = new Date(i.Year, i.Month, 0).toISOString().substring(0, 10);
      volume[key].push(portfolioItems.reduce((acc:any, curr:any) => {
        const agmtStartDate = new Date(curr.AgmtStartDate).toISOString().substring(0, 10);
        if (curr.AccountType == item && agmtStartDate <= lastDay) {
          acc++;
        }
        return acc
      }, 0))
      TCV[key].push(portfolioItems.reduce((acc:any, curr:any) => {
        const agmtStartDate = new Date(curr.AgmtStartDate).toISOString().substring(0, 10);
        if (curr.AccountType == item && agmtStartDate <= lastDay) {
          acc += curr.InitialTCV
        }
        return acc
      }, 0));
    });
  });
  this.initLineChart(Rolling12MonthsReverse,this.getdataset(volume),'RTMVolumeTrendByAccountType','Volume Trend by Account Type - Rolling 12 Months');
  this.initLineChart(Rolling12MonthsReverse,this.getdataset(TCV),'RTMInitialTCVTrendByAccountType','Initial TCV Trend by Account Type - Rolling 12 Months');
  };



  snapshotCharts(snapshotItems:any){
    const issueTags = ['ActiveEscalations','ActiveBreachesDisputes','ActiveDelayReliefEvents','QualityDeliveryFailures','ActiveChangeRequests','MissingResources','ServiceLevelsMissed','ClientEndorsments'];
    const efficiencyOptimisation = ['ProfitLeakage','CostAvoidance','ProactiveRevenueGeneration','Provisions','Accruals'];
    const efficiencyErosion = ['AgedDebt','ServiceCredits','LiquidatedDamages','WorkAtRisk','ConcessionsGiven','MissedBilling'];
    const efficiencyOptimisationValue = this.calDashboard(efficiencyOptimisation,snapshotItems).reduce((total:any, current:any) => total + current, 0);
    const efficiencyErosionValue = this.calDashboard(efficiencyErosion,snapshotItems).reduce((total:any, current:any) => total + current, 0);

    this.initPieChart(issueTags,this.calDashboard(issueTags,snapshotItems),'IssueDetails','Issue Details');
    this.initPieChart(['Efficiency Optimisation','Efficiency Erosion'],[efficiencyOptimisationValue,efficiencyErosionValue],'EfficiencyActivities','Efficiency Activities')
    this.initPieChart(efficiencyOptimisation,this.calDashboard(efficiencyOptimisation,snapshotItems),'EfficiencyOptimisation','Efficiency Optimisation');
    this.initPieChart(efficiencyErosion,this.calDashboard(efficiencyErosion,snapshotItems),'EfficiencyErosion','Efficiency Erosion');
  }

  riskCharts(riskItems:any){
    const riskStatusSet = new Set();
    riskItems.forEach((item:any) => riskStatusSet.add(item.RiskStatus));
    const riskStatus = [...riskStatusSet];
    this.initBarChart(riskStatus,this.riskCount(riskStatus,'RiskStatus',riskItems),'Rolling12MonthsRiskStatus','Rolling 12 Months Risk Status');

    const riskCategorySet = new Set();
    riskItems.forEach((item:any) => riskCategorySet.add(item.RiskCategory));
    const riskCategory = [...riskCategorySet];
    this.initPieChart(riskCategory,this.itemsCount(riskCategory,'RiskCategory',false,riskItems.filter((i:any)=>i.RiskStatus === "Active")),'OpenRiskByCategory','Open Risk By Category');
    
    const plotLookup:any = { "Very High": 5, "High": 5, "Medium": 3, "Low": 2, "Very Low": 1 };
    const inherentRiskPlot = riskItems.map((item:any) => ({
      x: plotLookup[item.InherentProbability] || 0,
      y: plotLookup[item.InherentImpact] || 0,
      xy: `${plotLookup[item.InherentProbability]}${plotLookup[item.InherentImpact]}`,
      r1: 10,
      title: item.Title
    }));
    inherentRiskPlot.sort((a:any, b:any) => a.xy - b.xy);
    const uniqueIXYValues = new Set();
    const uniqueInherentData = inherentRiskPlot.filter((item:any) => {
      if (uniqueIXYValues.has(item.xy)) {
        return false;
      } else {
        uniqueIXYValues.add(item.xy);
        return true;
      }
    });
    uniqueInherentData.forEach((item:any) => {
      item.r = inherentRiskPlot.filter((i:any) => i.xy === item.xy).length*10;
    });

    const residualRiskPlot = riskItems.map((item:any) => ({
      x: plotLookup[item.ResidualProbability] || 0,
      y: plotLookup[item.ResidualImpact] || 0,
      xy: `${plotLookup[item.ResidualProbability]}${plotLookup[item.ResidualImpact]}`,
      r1: 10,
      title: item.Title
    }));
    residualRiskPlot.sort((a:any, b:any) => a.xy - b.xy);
    const uniqueRXYValues = new Set();
    const uniqueResidualData = residualRiskPlot.filter((item:any) => {
      if (uniqueRXYValues.has(item.xy)) {
        return false;
      } else {
        uniqueRXYValues.add(item.xy);
        return true;
      }
    });
    uniqueResidualData.forEach((item:any) => {
      item.r = residualRiskPlot.filter((i:any) => i.xy === item.xy).length*10;
    });

    this.initBubbleChart(uniqueInherentData,'InherentRiskPlot','Inherent Risk Plot');
    this.initBubbleChart(uniqueResidualData,'ResidualRiskPlot','Residual Risk Plot');
  }
  

  //Common functions
  itemsCount(labels:any, key:string, isUser:boolean, array:any) {
    const count:any = {};
    labels.forEach((label:any) => {
      count[label] = array.reduce((acc:any, curr:any) => acc + (curr[key]?.Title === label && isUser || curr[key] === label && !isUser ? 1 : 0), 0);
    });
    return Object.values(count);
  }
  
  itemsTotal(labels:any, key:string, isUser:boolean, array:any) {
    const total:any = {};
    labels.forEach((label:any) => {
      total[label] = array.reduce((acc:any, curr:any) => acc + (curr[key] === label && !isUser || curr[key]?.Title === label && isUser ? curr.InitialTCV : 0), 0);
    });
    return Object.values(total);
  }
  calDashboard(labels:any,array:any){
    const dashboard:any = [];
    labels.forEach((item:any) => {
      const result = array.reduce((acc:any, obj:any) => acc + obj[item], 0);
      dashboard.push(result);
    });
    return dashboard
  }
  getdataset(data:any) {
    const datasets:any = [];
    Object.keys(data)
      .forEach(key => {
        datasets.push({
          label: key,
          data: data[key],
          fill: false,
          tension: 0.5,
          pointRadius: 5,
        })
      });
    return datasets
  }
  riskCount(labels:any, key:string, array:any) {
    const count:any = {};
    let oneYear = new Date()
    oneYear.setDate(new Date().getDate()-365);
    labels.forEach((label:any) => {
      count[label] = array.reduce((acc:any, curr:any) => acc + (curr[key] === label && curr[key] === 'Active' || curr[key] === label && curr['IdentifiedOn'] >=oneYear.toISOString().substring(0, 10)? 1 : 0), 0);
    });
    return Object.values(count);
  }
  activeRiskCount(labels:any, key:string, array:any) {
    const count:any = {};
    labels.forEach((label:any) => {
      count[label] = array.reduce((acc:any, curr:any) => acc + (curr[key] === label ? 1 : 0), 0);
    });
    return Object.values(count);
  }
  //Initiate Charts
  initPieChart(labels:any, data:any,canvasid:string,title:string){
    const chart:any  = new Chart(<HTMLCanvasElement>document.getElementById(canvasid), {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [{ data: data }],
      }
    });
    chart.options.plugins.title.text = title;
  }
  initLineChart(labels:any, data:any,canvasid:string,title:string){
    const chart:any = new Chart(<HTMLCanvasElement>document.getElementById(canvasid), {
      type: 'line',
      data: {
        labels: labels,
        datasets: data,
      }
    });
    chart.options.plugins.title.text = title;
  }
  initBarChart(labels:any, data:any,canvasid:string,title:string){
    const chart:any  = new Chart(<HTMLCanvasElement>document.getElementById(canvasid), {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{ data: data }],
      }
    });
    chart.options.plugins.title.text = title
  }
//   destroyChart()
  initBubbleChart(data:any,canvasid:any,title:any){
    const chart:any  = new Chart(<HTMLCanvasElement>document.getElementById(canvasid), {
      type: 'bubble',
      data: {
        datasets: [{
          data: data,
          backgroundColor : '#93003a'
        }]
      }
    });
    chart.options.scales['x'].max = 6;
    chart.options.scales['y'].max = 6;
    chart.options.scales['x'].ticks['stepSize'] = 1;
    chart.options.scales['y'].ticks['stepSize'] = 1;
    chart.options.scales['x']['beginAtZero'] = true;
    chart.options.scales['y']['beginAtZero'] = true;
    chart.options.plugins.title.text = title;
  }
}
