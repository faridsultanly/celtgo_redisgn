import React, { Component } from 'react'
import Button from '../components/layouts/Button';
import Card from '../components/cards/Card';
import { getExams } from '../actions/AdminAction';
import { connect } from 'react-redux';
import { changeStateValue } from '../redux/MainReducer';
import { withHooks } from '../services/withHooks';
import Header from '../components/layouts/Header';

export class ExamsPage extends Component {
    componentDidMount(){
        this.props.getExams();
    }
    editBtn(data){
        if(data == ""){
        
            this.props.navigate("/exam-create")
        }else{
            this.props.navigate(`/exam-edit/${data?.id}`)
        }
        
    }
    getAfterChange=()=>{
        this.props.getExams();
    }
  render() {
    const { exams } = this.props;

    return (
      <div className='flex w-full'>
        <Header />
        
        <div className=' w-full'>
            <div className='flex justify-end'>
                <Button onClick={this.editBtn.bind(this, '')} className="bg-orange-500 text-white" title="Add Exam" />
            </div>
            <div className='grid grid-cols-4 gap-10 mt-10'>
                {
                    exams?.map((data, i)=>{
                        return(
                            <Card
                                key={i}
                                title={data?.title}
                                url={`admin-exams/${data?.id}`}
                                getAfterChange={this.getAfterChange}
                                cardEditBtn={this.editBtn.bind(this, data)}
                            />
                        )
                    })
                }
            </div>
        </div>
      </div>
    )
  }
}
const mapStateToProps = (state) =>({
    exams: state.Data.exams
});
const mapDispatchToProps = { getExams, changeStateValue}
export default connect(mapStateToProps, mapDispatchToProps)(withHooks(ExamsPage))
