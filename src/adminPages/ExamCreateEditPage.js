import React, { Component } from 'react'
import { connect } from 'react-redux';
import Swal from 'sweetalert2';
import Input from '../components/layouts/Input';
import Button from '../components/layouts/Button';
import { getExamsData, insertNewItem } from '../actions/AdminAction';
import { changeStateValue } from '../redux/MainReducer';
import { withHooks } from '../services/withHooks';
import AddParentModal from '../components/modal/AddParentModal';
import ExamQuestions from '../components/ExamQuestions';
import AddQuestionModal from '../components/modal/AddQuestionModal';
import QuestionRoboModal from '../components/modal/QuestionRoboModal';
import Header from '../components/layouts/Header';
export class ExamCreateEditPage extends Component {
    state={
        examVisible: false,
        questionVisible: false,
        disabledBtn:false,
        questionPermission:true
    }
    componentDidMount(){
        if(this.props.params.id){
            this.props.getExamsData(this.props.params.id);
            this.setState({questionVisible:true})
        }else{
            this.props.changeStateValue({
                name: 'examData',
                value: {
                    id: '',
                    time:'',
                    title: '',
                    active: ''
                }
            });
            this.setState({examVisible:true, questionPermission:false})
        }
    }
    closeBtn(){
        this.props.navigate("/exams")
    }

    saveBtn(data){
        if(data?.title != '' && data?.time != ''){
            let formData = new FormData();
            formData.append("title", data?.title);
            formData.append("time", data?.time);
            let url = "admin-exams";
            if(this.props.params.id){
                formData.append("_method", "put");
                url = `admin-exams/${this.props.params.id}`
            }
            this.setState({disabledBtn:true})
            this.props.insertNewItem(url, formData)
            .then(resp=>{
                this.setState({disabledBtn:false})
                if(resp.msg == "success"){
                    Swal.fire(
                        'Good job!',
                        'Exam created successfully.',
                        'success'
                    );
                    this.props.changeStateValue({name: 'examData', value: resp.data});
                    this.props.navigate(`/exam-edit/${resp.data?.id}`);
                    this.setState({examVisible:false, questionVisible:true, questionPermission:false})
                }else{
                    Swal.fire(
                        'Error!',
                        'Something went wrong',
                        'error'
                    )
                }
                console.log(resp);
                
            })
        } 
    }

    addparentBtn=(data="", type="normal")=>{
        this.props.changeStateValue({
            name: "examParentData",
            value:{
                position:true, 
                id: data?.id?data?.id:'',
                exam_id:  data?.exam_id?data?.exam_id:'',
                level_id: data?.level_id?data?.level_id:'',
                parent_id: data?.parent_id?data?.parent_id:'',
                title:  data?.title?data?.title:'',
                description:  data?.description?data?.description:'',
                outline: data?.outline?data?.outline:'',
                prompt: data?.prompt?data?.prompt:'',
                last_prompt: data?.last_prompt?data?.last_prompt:'',
                audio_full_url: data?.audio_full_url?data?.audio_full_url:'',
                video_full_url: data?.video_full_url?data?.video_full_url:'',
                image_full_url: data?.image_full_url?data?.image_full_url:'',
                audio: data?.audio?data?.audio:'',
                video: data?.video?data?.video:'',
                image: data?.image?data?.image:'',
                sort: 0,
                score: data?.score?data?.score:'',
                type:data?.type?data?.type:'',
                robo: type == "normal"? false:true
            }
        })
    }
  render() {
    const {examData, examParentData, examQuestionData, roboQuestionsModa} = this.props;
    const {examVisible, questionVisible, disabledBtn} = this.state;
    return (
        <div className='flex w-full'>
            <Header />
            <div className='container ml-auto mr-auto mt-10 w-full' >
               <h2>Create Exam</h2>
               <div  className='bg-white w-full p-5 mt-3 shadow rounded-xl'>
                <div onClick={()=>this.setState({examVisible:!examVisible})} className='cursor-pointer'>
                    <h2 className='font-semibold text-xl'>Exam Details</h2>
                </div>
                {
                    examVisible?
                    <div className='mt-2'>
                        <div className='grid grid-cols-2 gap-6'>
                            <Input
                                type="text" className="bg-gray-200 rounded-xl p-2" 
                                name={'examData.title'} 
                                value={examData.title} title={'Title'} 
                                labelClass={'text-black text-sm'}
                                required={examData.title == ''?true:false}
                            />
                            <Input 
                                type="number" className="bg-gray-200 rounded-xl p-2" 
                                name={'examData.time'} 
                                value={examData.time} title={'Time'} 
                                labelClass={'text-black text-sm'}
                                required={examData.time == ''?true:false}
                            />
                        </div>
                        <div className='flex justify-between items-center mt-4'>
                            <Button disabled={disabledBtn} onClick={this.closeBtn.bind(this)} className="bg-red-700 text-white" title="Close" />
                            <Button disabled={disabledBtn} onClick={this.saveBtn.bind(this, examData)} className="bg-orange-500 text-white" title="Save" />
                        </div>
                    </div>:null
                }
                
               </div>

               <div  className='bg-white w-full p-5 mt-3 shadow rounded-xl'>
                    <div onClick={()=>this.setState({questionVisible:!questionVisible})} className='cursor-pointer'>
                        <h2 className='font-semibold text-xl'>Level Check English</h2>
                    </div>
                    {
                        questionVisible?
                        <div className='mt-4'>
                            <div className='flex items-center gap-3'>
                                <Button onClick={this.addparentBtn.bind(this, "", "normal")} className="bg-orange-500 text-white" title="Add parent" />
                                <Button onClick={this.addparentBtn.bind(this,  "", "robo")} className="bg-orange-500 text-white" title="Add parent with ROBO" />
                            </div>
                            <div className='bg-gray-200 p-3 mt-2 rounded-xl flex flex-col gap-3'>

                                {
                                    examData?.questions?.map((data, i)=>{
                                        return(
                                            <ExamQuestions addparentBtn={this.addparentBtn} key={i} questions={data} />
                                        )
                                    })
                                }
                            </div>
                        </div>:null
                    }
                </div>
            </div>
            {
                examParentData?.position?
                <AddParentModal />:null
            } 
            {
                examQuestionData?.position?
                <AddQuestionModal />:null
            }       
            {
                roboQuestionsModa?.position?
                <QuestionRoboModal />:null
            }       
           
            
        </div>
    )
  }
}
const mapStateToProps = (state) =>({
    examData: state.Data.examData,
    examParentData: state.Data.examParentData,
    examQuestionData: state.Data.examQuestionData,
    roboQuestionsModa: state.Data.roboQuestionsModa,
});
const mapDispatchToProps = { insertNewItem, changeStateValue, getExamsData}
export default connect(mapStateToProps, mapDispatchToProps)(withHooks(ExamCreateEditPage))
