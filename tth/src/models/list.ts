export interface Associates{
      EmpNo: string;
      Name: string;
      Mentor: string;
      Level: string;
      StartDate: string;
      EndDate: string;
      CompletionStatus: number;
    }




    export interface AssociateState {
      data: Associates[];
    }
