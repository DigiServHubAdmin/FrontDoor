import { Injectable } from '@angular/core';
import { spFields } from './interface';
import { DDCollection } from './ddcollection';
import { IListTemplate } from './ilisttemplate';
import { ConnectDB } from './connectdb';
import { ContractManagement } from './contractmanagement';
import { Tasks } from './tasks';
import { Bulletin } from './bulletin';
import { CTLibrary } from './ctlibrary';
import { Feedback } from './feedback';
import { KnowledgeHub } from './knowledgehub';
import { Profiles } from './profiles';
import { MasterAgreement } from './masteragreement';
import { ProcessingInformation } from './processinginformation';
import { TDChangeRequest } from './tdchangerequest';
import { Forum } from './forum';
import { QualityCheck } from './qualitycheck';
import { InternalPermissions } from './internalpermissions';

@Injectable({
  providedIn: 'root',
})
export class DatabaseService {
  constructor() {}

  public IListTemplate: spFields[] = IListTemplate;
  public DDCollection: spFields[] = DDCollection;
  public ConnectDB: spFields[] = ConnectDB;
  public ContractManagement: spFields[] = ContractManagement;
  public Tasks: spFields[] = Tasks;
  public Bulletin: spFields[] = Bulletin;
  public CTLibrary: spFields[] = CTLibrary;
  public Feedback: spFields[] = Feedback;
  public KnowledgeHub: spFields[] = KnowledgeHub;
  public Profiles: spFields[] = Profiles;
  public MasterAgreement: spFields[] = MasterAgreement;
  public ProcessingInformation: spFields[] = ProcessingInformation;
  public TDChangeRequest: spFields[] = TDChangeRequest;
  public Forum: spFields[] = Forum;
  public QualityCheck: spFields[] = QualityCheck;
  public InternalPermissions: spFields[] = InternalPermissions;


  getDbData(dbname: string, fieldTypeKind?: number): spFields[] {
    let data: spFields[] = [];
    switch (dbname) {
      case 'IListTemplate':
        data = this.IListTemplate;
        break;
      case 'DDCollection':
        data = this.DDCollection;
        break;
      case 'ConnectDB':
        data = this.ConnectDB;
        break;
      case 'ContractManagement':
        data = this.ContractManagement;
        break;
      case 'Tasks':
        data = this.Tasks;
        break;
      case 'Bulletin':
        data = this.Bulletin;
        break;
      case 'CTLibrary':
        data = this.CTLibrary;
        break;
      case 'Feedback':
        data = this.Feedback;
        break;
      case 'KnowledgeHub':
        data = this.KnowledgeHub;
        break;
      case 'Profiles':
        data = this.Profiles;
        break;
      case 'MasterAgreement':
        data = this.MasterAgreement;
        break;
      case 'ProcessingInformation':
        data = this.ProcessingInformation;
        break;
      case 'TDChangeRequest':
        data = this.TDChangeRequest;
        break;
      case 'Forum':
        data = this.Forum;
        break;
      case 'QualityCheck':
        data = this.QualityCheck;
        break;
      case 'InternalPermissions':
        data = this.InternalPermissions;
        break;
      default:
        break;
    }
    if (fieldTypeKind !== undefined) {
      data = data.filter((item) => item.FieldTypeKind === fieldTypeKind);
    }

    return data;
  }
}
